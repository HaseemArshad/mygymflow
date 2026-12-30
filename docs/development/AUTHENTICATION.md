# Authentication and tests

See [manual setup](../setup/SUPABASE_AUTH.md) and [ADR-0003](../decisions/0003-supabase-authentication.md). Keep Production settings empty pending dedicated infrastructure. Rebuild when public configuration changes. There is no fallback to development. With missing or malformed settings, / stays public and /login shows unavailable. /dashboard redirects there.

## Request lifecycle

Route groups organize the source without changing URLs. The form submits a [Next.js Server Action](https://nextjs.org/docs/app/guides/data-security) via POST. Preserve Origin and Host checks and avoid permissive allowed origins. Treat every action as directly callable. Zod checks fields and preserves password whitespace. A fresh server client signs in through Supabase, writes SDK cookies and redirects only to /dashboard. No signup, return URL or password logging. The SDK owns session persistence. Avoid unsafe HTML and untrusted scripts because browser-accessible cookies can be stolen by XSS.

A short-lived JWT proves identity until expiry. A rotating refresh token obtains a replacement pair. [Proxy](https://supabase.com/docs/guides/auth/server-side/nextjs) calls getClaims on login and dashboard requests, forwarding updates to both the current request and browser. Extend its matcher with new private paths. Keep private responses dynamic, private and out of shared and service worker caches. Storage eviction, revoked refresh credentials or browser policies may require another login.

A verified signature alone cannot establish current revocation status. The page calls requireUser and logout checks verifiedId with getUser against Auth. Deny anonymous and unconfirmed users. Local [sign-out](https://supabase.com/docs/reference/javascript/auth-signout) ends this session only. If it fails, retry on a working connection. Do not assume successful revocation or immediate invalidation of copied JWTs. See [sessions](https://supabase.com/docs/guides/auth/sessions).

The server-only profile repository verifies the current account for each operation. It ignores client IDs and editable metadata for authorization. [Profile grants and RLS](DATABASE_SECURITY.md) independently enforce ownership and the non-anonymous claim. They do not independently enforce email confirmation or MFA. Keep provider provisioning restricted. Login creates no profile.

Proxy rebuilds the forwarded request after each cookie batch. Retain earlier response cookies and SDK cache headers across batches, allow later header values to replace earlier ones and finish with private, no-store. Server Components read cookies, actions write through the request cookie store and future Route Handlers must pass the actual returned response. A refresh failure grants nothing. If identity verification fails during logout, assume the session may survive and follow [incident response](INCIDENT_RESPONSE.md).

## Abuse and availability

[Supabase limits](https://supabase.com/docs/guides/auth/rate-limits) apply to the public provider even when Vercel is bypassed. Password failures count toward the per-IP token bucket shared with refresh, PKCE and ID grants. Default refill is 150 per five minutes with bursts up to 30. Review rate_limit_token_refresh and available project controls before changing anything. This is not a per-account lockout. Signup, OTP, verification, recovery, anonymous and MFA operations have separate or shared endpoint quotas. Built-in mail is limited to two messages per project per hour. Handle 429 with a wait message. Never retry aggressively.

Server Actions can share egress IPs and exhaust each other's bucket. Trusted forwarding requires provider opt-in and a secret API key. Do not trust arbitrary forwarding headers or add privileged credentials. Vercel provides [DDoS mitigation](https://vercel.com/docs/vercel-firewall/ddos-mitigation) and Hobby supports [one fixed-window rate rule](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) within [three custom rules](https://vercel.com/docs/vercel-firewall/vercel-waf/usage-and-pricing). Review included usage, shared IP impact and actual POST /login traffic in Preview before separately approving enforcement. Neither distributed attacks nor quota exhaustion are eliminated. No application limiter or lockout. Reconsider distributed limits with usage.

Before production evaluate [Turnstile Free](https://developers.cloudflare.com/turnstile/plans/) against automated abuse. Requires approval, allowed domains, client widget with public site key and passing captchaToken to signInWithPassword for [Supabase verification](https://supabase.com/docs/guides/auth/auth-captcha) with the provider-held secret. Test expired challenges, JavaScript blockers, privacy impact, Safari and accessibility. Challenges may interrupt login.

## Phase 3F security choices

Keep provider limits pending a private review of actual settings, shared IP behavior, 429s and quota trends. Effective project limits are unverified. No load probes. Defer CAPTCHA while registration stays closed and there is no observed abuse. Supabase also supports hCaptcha. Either provider adds an external dependency and can interrupt autofill. Deploy and test token handling before enforcement. Vercel rules cannot protect direct Auth or Data API traffic.

Retain Free. [Leaked-password screening](https://supabase.com/docs/guides/auth/password-security) uses Pwned Passwords and requires Pro or above. Strengthening the policy still permits existing weak passwords at sign-in. Replace suspected passwords explicitly. A unique manager-generated password, administrative MFA and revocation procedures reduce risk without providing breach screening.

| Application option | Trade-off |
| --- | --- |
| Password with persistent sessions, current | Convenient on iPhone. Password theft can establish a new session. |
| Optional TOTP | Protects enrolled accounts only if lower-assurance access is denied for them. Enrollment and downgrade policy are more complex. |
| Required TOTP for the production account, recommended before personal data | Basic authenticator MFA is available on [Free](https://supabase.com/pricing). Adds a challenge on new sessions and a lost-device recovery obligation. A stolen verified session still needs revocation. |

No MFA change approved. First rehearse identity-verified recovery from a lost factor, including a separately secured second factor where supported. Then scope [enrollment, challenge and verification](https://supabase.com/docs/guides/auth/auth-mfa) to a restricted setup flow. Require aal2 on protected server paths and in database policies for every operation, including direct API requests. Test unenrolled and aal1 denial, failed and expired challenges, aal2 owner success, cross-owner denial, refresh, factor removal, recovery, independent devices and Safari app switching. Review any migration separately.

## Deterministic Edge checks

Stage D exercises two additional synthetic cases. An expired session with a rejected refresh must return to login. A renewable session starts with an unusable access token, requires the SDK refresh path, survives a real Edge process restart in a temporary mock-only profile and remains signed out after a second restart. The mock allows repeated concurrent refresh calls. It does not model live rotation, revocation or provider timing. The expired case can emit synthetic SDK errors in the test server. Never enable this provider against real credentials.

Use separate fresh PowerShell terminals at the repository root. Run sequentially. Rebuild for each configuration. No editing .env.local. The synthetic provider intercepts server requests only in the test process. Never deploy that preload. The generated test sessions have no live authority.

```powershell
$env:NEXT_PUBLIC_SUPABASE_URL='https://synthetic.supabase.co'
$env:NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY='sb_publishable_synthetic'
$env:AUTH_TEST_MODE='mock'
npm.cmd run build
npm.cmd run test:e2e
```

For the empty environment use a child process to preserve empty values on Windows.

```powershell
node -e "process.env.NEXT_PUBLIC_SUPABASE_URL='';process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY='';process.env.AUTH_TEST_MODE='empty';require('@next/env').loadEnvConfig(process.cwd());if(process.env.NEXT_PUBLIC_SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)throw Error('Unexpected configuration');require('node:child_process').execSync('npm.cmd run build && npm.cmd run test:e2e',{stdio:'inherit'})"
```

The synthetic provider simulates password rejection, login, reload and logout. Vitest simulates an expired session with stale identity data and verifies denial. The Proxy test simulates SDK cookie rotation and checks request and response propagation and cache headers. These tests do not exercise live token expiry or revocation. See the [manual checks](../setup/SUPABASE_AUTH.md#manual-checks).

Run npm.cmd test for validation, failure mapping, identity, refresh propagation and contrast. Browser tests use synthetic content only. Keep live checks separate, never save authentication traces and do not run load tests.

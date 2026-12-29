# Authentication and tests

See [manual setup](../setup/SUPABASE_AUTH.md) and [ADR-0003](../decisions/0003-supabase-authentication.md). Keep Production settings empty pending dedicated infrastructure. Rebuild when public configuration changes. There is no fallback to development. With missing or malformed settings, / stays public and /login shows unavailable. /dashboard redirects there.

## Request lifecycle

Route groups organize the source without changing URLs. The form submits a [Next.js Server Action](https://nextjs.org/docs/app/guides/data-security) via POST. Preserve Origin and Host checks and avoid permissive allowed origins. Treat every action as directly callable. Zod checks fields and preserves password whitespace. A fresh server client signs in through Supabase, writes SDK cookies and redirects only to /dashboard. No signup, return URL or password logging. The SDK owns session persistence. Avoid unsafe HTML and untrusted scripts because browser-accessible cookies can be stolen by XSS.

A short-lived JWT proves identity until expiry. A rotating refresh token obtains a replacement pair. [Proxy](https://supabase.com/docs/guides/auth/server-side/nextjs) calls getClaims on login and dashboard requests, forwarding updates to both the current request and browser. Extend its matcher with new private paths. Keep private responses dynamic, private and out of shared and service worker caches. Storage eviction, revoked refresh credentials or browser policies may require another login.

A verified signature alone cannot establish current revocation status. The page calls requireUser and logout checks verifiedId with getUser against Auth. Deny anonymous and unconfirmed users. Local [sign-out](https://supabase.com/docs/reference/javascript/auth-signout) ends this session only. If it fails, retry on a working connection. Do not assume successful revocation or immediate invalidation of copied JWTs. See [sessions](https://supabase.com/docs/guides/auth/sessions).

Authentication establishes identity. Authorization determines which operations and records it permits. Check identity beside every protected read and write, ignore client IDs and editable metadata for authorization, and enforce ownership again with RLS in Phase 3E. Test owner success, anonymous and second-user denial including writes. No data tables exist here.

## Abuse and availability

[Supabase limits](https://supabase.com/docs/guides/auth/rate-limits) apply to the public provider even when Vercel is bypassed. Password failures count toward the per-IP token bucket shared with refresh, PKCE and ID grants. Default refill is 150 per five minutes with bursts up to 30. Review rate_limit_token_refresh and available project controls before changing anything. This is not a per-account lockout. Signup, OTP, verification, recovery, anonymous and MFA operations have separate or shared endpoint quotas. Built-in mail is limited to two messages per project per hour. Handle 429 with a wait message. Never retry aggressively.

Server Actions can share egress IPs and exhaust each other's bucket. Trusted forwarding requires provider opt-in and a secret API key. Do not trust arbitrary forwarding headers or add privileged credentials. Vercel provides [DDoS mitigation](https://vercel.com/docs/vercel-firewall/ddos-mitigation) and Hobby supports [one fixed-window rate rule](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) within [three custom rules](https://vercel.com/docs/vercel-firewall/vercel-waf/usage-and-pricing). Review included usage, shared IP impact and actual POST /login traffic in Preview before separately approving enforcement. Neither distributed attacks nor quota exhaustion are eliminated. No application limiter or lockout. Reconsider distributed limits with usage.

Before production evaluate [Turnstile Free](https://developers.cloudflare.com/turnstile/plans/) against automated abuse. Requires approval, allowed domains, client widget with public site key and passing captchaToken to signInWithPassword for [Supabase verification](https://supabase.com/docs/guides/auth/auth-captcha) with the provider-held secret. Test expired challenges, JavaScript blockers, privacy impact, Safari and accessibility. Challenges may interrupt login.

## Deterministic Edge checks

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

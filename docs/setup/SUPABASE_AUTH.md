# Private development accounts

Use the existing authorized development account for repeat checks. See [verification status](../../PROGRESS.md). Developer actions only. No settings were applied by the code. Every confirmed email account in this project can currently enter the verification page. Hiding registration controls cannot restrict a public Auth endpoint.

1. Open the [Supabase dashboard](https://supabase.com/dashboard) and verify **mygymflow-dev** before each change. Audit existing Authentication users for unexpected accounts.
2. Under Authentication, review Sign In / Providers and enable email/password. Disable unused providers and automatic anonymous access.
3. Switch off **Allow new users to sign up** and save. Confirm **Allow anonymous sign-ins** is off separately. Reopen and verify both settings. See [provider configuration](https://supabase.com/docs/guides/auth/general-configuration).
4. Keep email confirmation enabled. For initial provisioning only, use Authentication > Users > Add user to create a synthetic development user with a unique generated password. Only auto-confirm a controlled test address. Otherwise complete confirmation privately. The app requires a confirmed email.
5. Review the Email provider password minimum. Aim for at least 12 characters where supported. Prefer unique 20–24 character manager-generated passwords over complex composition requirements. [Leaked-password screening](https://supabase.com/docs/guides/auth/password-security) requires Pro.
6. Review Authentication → Rate Limits, attack protection and Sessions. Compare actual limits to the [abuse guidance](../development/AUTHENTICATION.md). Keep normal token expiration and refresh rotation. Leave CAPTCHA disabled until approved client integration is ready. Advanced inactivity, time-box and single-session controls require Pro.
7. Review [URL Configuration](https://supabase.com/docs/guides/auth/redirect-urls). Use an approved development Site URL. Password login redirects internally and needs no callback. Only allow exact approved local or trusted HTTPS callbacks when adding confirmation, recovery or OAuth flows. Avoid broad Preview wildcards.
8. On each PC follow [local setup](DEVELOPMENT_WORKFLOW.md). Run the diagnostic. Verify the two dashboard switches and compare the development Auth settings response privately. With separate authorization for active probes only, check public signup and anonymous rejection through the provider SDK in an isolated dev client with persistence disabled, once each, using disposable synthetic inputs. Confirm explicit provider denials and no new users. Stop and investigate any unexpected creation. Never send credentials, session output or HAR files to logs or chat.
9. Follow the [manual checks](#manual-checks) on local development and the trusted Preview. Keep logs, screenshots with identifiers and session data private.

## Manual checks

Use the approved Preview only after [deployment verification](../development/SECURITY_VALIDATION.md#private-dashboard-checks). On the physical iPhone include Show/Hide, Face ID-assisted autofill where available, keyboard dismissal, no horizontal overflow, refresh, close and reopen Safari, logout, Back and direct dashboard denial. If Add to Home Screen is offered, open the shortcut separately, record its launch mode and repeat sign-in and sign-out checks. Do not assume session sharing or offline support. Browser emulation cannot close this gate.

The developer provisioned the account and confirmed local [password login](https://supabase.com/docs/guides/auth/passwords) and dashboard rendering on 2026-12-29. Both signup switches were confirmed off. A read-only development settings check also confirmed disabled signup and anonymous access, enabled email and required confirmation. No account creation probes ran.

1. In a fresh private window request /dashboard. Expect /login without protected content. Try one incorrect password. Expect a generic incorrect email or password message without account status or provider details. Close the private window.
2. In a regular browser profile with persistent storage, sign in with the existing account. Check the dashboard confirmation and Sign out. Reload, then close and reopen the browser and revisit /dashboard. Expect continued access where supported. Record any storage restrictions.
3. For optional live refresh evidence, revisit after normal access-token expiry while the refresh session is valid. Expect continued access. Review refresh events privately. With an already invalid or expired session that cannot refresh, expect /login. Do not alter timeouts, copy tokens or revoke sessions for this check. Mock coverage is described in [authentication tests](../development/AUTHENTICATION.md).
4. Sign out of the test session. Check Back, reload and direct /dashboard navigation. No protected content should be available.
5. After approved publication, filter Vercel Deployments by Preview and chore/cloud-security-validation. Match the reviewed commit and Ready status. Confirm Preview uses development settings. Pass Vercel protection separately, then repeat the app checks. Inspect the mascot, entry link, login and dashboard and check for unexpected console errors. Leave Production untouched.
6. On physical iPhone Safari open the same trusted URL. Check portrait and landscape, no horizontal overflow, black and pink contrast, clear ear gap, keyboard, 44px targets, VoiceOver, zoom, paste and password manager autofill. Sign in, check the dashboard, reload, sign out and revisit /dashboard to verify denial. Installed apps may use separate storage.

7. While signed in, open /login and expect /dashboard. Use another regular browser profile or Safari with independent storage. Sign in separately and sign out locally in the first browser. Verify the second session still works on reload, then sign out there. A second tab may share cookies. Check previously open tabs on reload. Stop on any unexpected protected content.
8. For Phase 3F record each result privately by environment, browser, date and pass, fail or inconclusive. Distinguish a successful reload from confirmed refresh after natural expiry. If the provider event cannot be confirmed, leave refresh unverified. Never share tokens, screenshots, logs or account identifiers.

## Recovery and production gate

Follow the [account and device incident checklist](../development/INCIDENT_RESPONSE.md). Recovery actions require separate approval.

Protect GitHub, Vercel, Supabase and administrative email with MFA and unique passwords. Keep recovery codes offline, restrict admin access and review authentication and deployment activity privately.

For password changes or lost access, independently verify the account owner. Use the protected administration environment's supported [user password update](https://supabase.com/docs/reference/javascript/auth-admin-updateuserbyid) with a fresh generated password. Keep admin credentials entirely outside the app. Verify recovery and session revocation before production. No reset UI or mail callback is implemented. Test delivery, exact redirect allowlists and recovery before relying on email.

For suspected compromise, ban the account through Auth administration, revoke sessions, rotate the password, investigate access and verify denial before reinstatement. With a valid controlled user session, Supabase global sign-out revokes all refresh sessions. Do not assume JWTs expire immediately. Before deletion review data retention, ownership and recovery separately. Provision future accounts manually and test user isolation first.

Before any real records require a separate approved production project, tested recovery and backups, abuse controls and a decision on [TOTP MFA](https://supabase.com/docs/guides/auth/auth-mfa). Basic MFA is [included on Free](https://supabase.com/pricing). Enforce assurance levels in server checks and RLS if enabled. Password theft remains a risk until then.

## Dedicated database test accounts

Use two synthetic aliases you control. Both confirmed accounts can enter the development application and trusted Preview. Protect them like the existing account.

1. Verify mygymflow-dev and its reference. In Authentication > Users choose Add user > Create new user. Avoid invitations. Create A and B separately with distinct password-manager generated passwords. Confirm only controlled addresses. Keep signup and anonymous login off. Leave the original account and profiles untouched.
2. Verify both show as confirmed. Keep UUIDs, credentials and screenshots private.
3. Run git check-ignore .env.database-test.local and verify it returns the filename. Use that ignored root file on the testing PC. Copy only the two NEXT_PUBLIC_SUPABASE_ and five MYGYMFLOW_TEST_ variable names from [the example](../../.env.example) if the file is absent on PC 2. Populate the URL and publishable key from development .env.local, the reference from the dashboard and the two credential pairs privately. Single-quote passwords containing # or spaces. Use UTF-8. Never include a privileged key or write authorization.

Stop before login or [live tests](../development/DATABASE_SECURITY.md). Never use these identities for ordinary development data.

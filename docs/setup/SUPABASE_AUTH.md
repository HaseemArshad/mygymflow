# Private development accounts

Developer actions only. No settings were applied by the code. Every confirmed email account in this project can currently enter the verification page. Hiding registration controls cannot restrict a public Auth endpoint.

1. Open the [Supabase dashboard](https://supabase.com/dashboard) and verify **mygymflow-dev** before each change. Audit existing Authentication users for unexpected accounts.
2. Under Authentication, review Sign In / Providers and enable email/password. Disable unused providers and automatic anonymous access.
3. Switch off **Allow new users to sign up** and save. Confirm **Allow anonymous sign-ins** is off separately. Reopen and verify both settings. See [provider configuration](https://supabase.com/docs/guides/auth/general-configuration).
4. Keep email confirmation enabled. Under Authentication → Users → Add user, manually create a synthetic development user with a unique generated password. Only auto-confirm a controlled test address. Otherwise complete confirmation privately. The app requires a confirmed email.
5. Review the Email provider password minimum. Aim for at least 12 characters where supported. Prefer unique 20–24 character manager-generated passwords over complex composition requirements. [Leaked-password screening](https://supabase.com/docs/guides/auth/password-security) requires Pro.
6. Review Authentication → Rate Limits, attack protection and Sessions. Compare actual limits to the [abuse guidance](../development/AUTHENTICATION.md). Keep normal token expiration and refresh rotation. Leave CAPTCHA disabled until approved client integration is ready. Advanced inactivity, time-box and single-session controls require Pro.
7. Review URL Configuration. Use an approved development Site URL. Password login redirects internally and needs no callback. Only allow exact approved local or trusted HTTPS callbacks when adding confirmation, recovery or OAuth flows. Avoid broad Preview wildcards.
8. On each PC follow [local setup](DEVELOPMENT_WORKFLOW.md). Run the diagnostic. With separate authorization, check public signup and anonymous rejection through the provider SDK in an isolated dev client with persistence disabled, once each, using disposable synthetic inputs. Confirm explicit provider denials and no new users. Stop and investigate any unexpected creation. Never send credentials, session output or HAR files to logs or chat.
9. Use a private browser window. Visit /dashboard, expect /login. Try one incorrect password then the approved synthetic login. Reload, reopen the browser and revisit after access-token expiry. Sign out and verify Back, reload and direct dashboard navigation cannot retrieve protected content. Review Authentication logs for expected outcomes and anomalies without exporting identifiers.
10. Repeat on a trusted Vercel Preview with Development and Preview isolated from Production. On real iPhone Safari check portrait, landscape, keyboard, VoiceOver, zoom, saved credentials, paste and reopening. Apple Passwords may unlock saved credentials with Face ID. Browser and installed contexts may have different storage.

## Recovery and production gate

Protect GitHub, Vercel, Supabase and administrative email with MFA and unique passwords. Keep recovery codes offline, restrict admin access and review authentication and deployment activity privately.

For password changes or lost access, independently verify the account owner. Use the protected administration environment's supported [user password update](https://supabase.com/docs/reference/javascript/auth-admin-updateuserbyid) with a fresh generated password. Keep admin credentials entirely outside the app. Verify recovery and session revocation before production. No reset UI or mail callback is implemented. Test delivery, exact redirect allowlists and recovery before relying on email.

For suspected compromise, ban the account through Auth administration, revoke sessions, rotate the password, investigate access and verify denial before reinstatement. With a valid controlled user session, Supabase global sign-out revokes all refresh sessions. Do not assume JWTs expire immediately. Before deletion review data retention, ownership and recovery separately. Provision future accounts manually and test user isolation first.

Before any real records require a separate approved production project, tested recovery and backups, abuse controls and a decision on [TOTP MFA](https://supabase.com/docs/guides/auth/auth-mfa). Basic MFA is [included on Free](https://supabase.com/pricing). Enforce assurance levels in server checks and RLS if enabled. Password theft remains a risk until then.

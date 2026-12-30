# Account and device incident response

Developer checklist only. No recovery action has been performed or tested. Obtain separate authorization before changing a provider, revoking sessions or touching Production. Verify the environment and affected identity privately. Record only sanitized times, actions and outcomes outside Git.

## Prepare privately

- Verify MFA on GitHub, Vercel, Supabase and their identity providers, including alternate login methods. Protect recovery email and the password manager independently. Use unique generated passwords. Store recovery codes and manager recovery material separately from everyday devices. Verify access from a trusted second device before retiring an old one.
- Review trusted devices, active sessions, OAuth apps, GitHub Apps, personal tokens, deploy keys, integrations and team membership. Remove unnecessary rights only after checking dependencies and receiving approval. Maintain a separate trusted recovery path for each administrative account.

## Recover access

1. From a trusted device verify ownership independently. Secure email and recover the password manager using its approved recovery process. For administrative lockout use a backup factor, offline recovery code or the affected provider's official recovery process. Never share codes or secrets.
2. For the manually provisioned app account, verify project and user before an authorized administrator performs a [supported password update](https://supabase.com/docs/reference/javascript/auth-admin-updateuserbyid) from a protected administrative environment. Use a fresh generated password. Never put an admin key in the application, CLI history or repository. Keep the same user ID. Deleting the Auth account cascades to its profile.
3. Email recovery is not operational here. Before relying on it, separately approve a [recovery flow](https://supabase.com/docs/guides/auth/passwords), verify sender delivery and [SMTP restrictions](https://supabase.com/docs/guides/auth/auth-smtp), link expiry, resend limits and exact per-environment HTTPS callbacks or approved localhost. Never send Production links to Preview. Test expired and reused links and return identical public responses for unknown addresses. Do not forward links or enable a public reset UI by default.
4. Confirm fresh login and ownership. For compromise follow containment below, including independent revocation. Test recovery with approved isolated accounts before relying on it.

## Contain compromise

If a rehearsal points at an unexpected host, exposes a port beyond loopback or shows non-fixture identities, stop before any writes, export or cleanup. Isolate only the verified local services. Report the category and location privately and obtain target-specific approval before investigating another environment. Treat possible archive or key exposure separately and verify another recovery point before replacing anything.

| Situation | Approved operator response |
| --- | --- |
| Lost iPhone | Mark lost and lock remotely from a trusted device. Consider authorized erase. Review saved credentials, email, autofill and authenticator access. Revoke affected sessions. |
| Lost PC | Lock or isolate it. Review browser profiles, local environment files, Git credentials, SSH keys, CLI sessions, backups and password manager access. Invalidate affected credentials from a clean device. |
| App password or session theft | Restrict access through Auth administration where necessary. Replace compromised passwords and revoke refresh sessions globally. Review unexpected identities and access before restoring service. |
| Supabase administrative or secret key exposure | Secure the administrator first. Identify key type and scope, revoke affected personal tokens or replace compromised secret keys, update trusted consumers and verify old access fails. A public publishable key alone is expected. Treat signing-key exposure separately under provider guidance. Review Auth, grants, RLS and data integrity. |
| GitHub compromise | Recover account and MFA, end unfamiliar sessions, revoke affected PATs and SSH keys, inspect connected apps, rules, commits, workflows and deployment triggers. Review any downstream secrets exposed to builds. |
| Vercel compromise | Secure the identity provider and team access. Revoke affected tokens, review integrations, deployments, domains, logs and variable scopes. Replace exposed downstream credentials and redeploy only reviewed code with approval. |

The app's Sign out uses local scope. For a lost device use an authorized trusted user session with [global sign-out](https://supabase.com/docs/guides/auth/signout) or the provider's available administrative session controls. Global scope includes the current session. Others scope preserves it. If access is unavailable, escalate through the protected administrative recovery path. Never paste a token into a console. Clearing local browser data removes that browser's copy only.

Revocation prevents continued refresh. Existing [access tokens](https://supabase.com/docs/guides/auth/sessions) can remain valid until expiry. Password replacement and project key rotation have distinct purposes. Do not assume either immediately invalidates every token. Check old-session denial after expiry, verify fresh access, inspect provider activity and confirm data integrity before lifting restrictions. Never delete accounts or rewrite history as routine containment.

# Production setup

Planning only. Follow the [release gates](../development/RELEASE_WORKFLOW.md). Record only sanitized pass, fail or pending outcomes. Confirm the target privately before every change. Permission for one row never grants permission for the next.

## F1 closed provisioning

| Required permission and action | Expected evidence | Failure response |
| --- | --- | --- |
| Organization owner checks available Free capacity, region, project name mygymflow-prod and zero new recurring cost | Developer confirms region, slot, plan, administrative MFA and recovery access | Defer if capacity, recovery or pricing is uncertain |
| Authorized owner creates a separate project and immediately restricts [Auth](https://supabase.com/docs/guides/auth/general-configuration) | Independently compare dashboard identity and endpoint against development. Disable public signup and anonymous access through Auth settings. Require confirmed email, review exact site and recovery URLs, providers, limits and security controls. Verify no unexpected users | Keep disconnected, investigate unexpected users or settings and escalate. Do not delete projects automatically |
| Database operator uses a separate private workspace and explicitly approved migration revision | No development link or copied environment. Review empty history, expected dry run and initial recovery baseline. Apply reviewed SQL only after migration authorization | Stop on inconsistent identifiers, unexpected SQL or partial application. Follow [failure handling](../development/RELEASE_WORKFLOW.md#later-releases-and-failure-handling) |
| Authorized reviewer compares catalog and [security checks](../development/DATABASE_SECURITY.md) | History, schema, defaults, constraints, trigger, private function, grants, ownership policies, exposed schemas and advisors reviewed. Anonymous access denied. Document plan limitations and residual risks | Keep access off and review corrections separately. No production fixtures or development write tests |
| Project and deployment owners verify isolation and plan [independent recovery](../development/DATABASE_RECOVERY.md) | No personal account, no copied records, no Production Supabase variables. Development and Preview still use mygymflow-dev. F2 and F3 remain pending | Withhold activation. Escalate unexpected access under [incident response](../development/INCIDENT_RESPONSE.md) |

## Activation

Only F5 after F3 evidence, F4 merge, verified unconfigured main deployment and separate approval. Recheck project identity, backups, recovery access, device results, administrator MFA, application MFA and CAPTCHA decisions and unresolved advisories. Stop on failed gates.

1. The authorized Auth administrator privately provisions only the approved personal account. Confirm identity and recovery procedure. Halt on mismatch. Never transfer a development account.
2. The Vercel operator sets only NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY from mygymflow-prod in Production. Both are browser-visible. Verify scopes privately and [redeploy](https://vercel.com/docs/environment-variables) the accepted main revision. Never promote a build configured for development.
3. The developer checks the deployed SHA, branding, sign-in, unauthenticated dashboard denial, private login, refresh, persistence, logout and Back on desktop and physical Safari. Inspect cache directives, console and sanitized logs. Verify project identity, connectivity, grants and RLS through approved minimal reads. Confirm development identities are absent through account inventory without submitting development credentials. No personal records or synthetic users for smoke tests.
4. Record acceptance or stop. On failure seek approval to route back to a compatible unconfigured build and remove Production variables for future builds. Verify direct routes and older deployment access. Removing variables alone leaves existing builds unchanged. Contain suspected credential or session exposure separately. Preserve the database.

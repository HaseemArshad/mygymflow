# Public repository safety

Adapted from InstaVest. Public source code does not imply public application access.

- Never commit actual credentials, tokens, .env files, personal health exports, workout/food records, screenshots with personal data, database dumps or employer material. Use synthetic fixtures and original/licensed assets only.
- .env.example contains variable names and empty placeholders only. Actual values live in ignored .env.local on each Windows PC and Vercel environment settings. Use a password manager for transfer. Supabase publishable key is designed for client use with RLS; service role/secret keys and USDA key are server-only. Never prefix secrets with NEXT_PUBLIC_.
- Keep health exports and encrypted backups outside the repository even if ignored. Review git diff --cached before every commit. Enable secret scanning/push protection where available. If a secret leaks, revoke/rotate immediately; deletion in a later commit does not erase history.
- Require Supabase authentication, disable public signup, enforce RLS and ownership checks on every personal table and API. Test anonymous and second-user denial before real data. Do not rely on hidden URLs or frontend checks.
- Apple Shortcut uses a scoped revocable ingestion token, never a Supabase service key. Do not publish a configured shortcut. No sensitive request bodies in logs.
- Separate preview/dev from production data; never expose production secrets to untrusted PR builds. Keep real health data out of CI, issue reports and AI prompts. No public database access beyond authenticated RLS policies.
- Review deployment settings and verify restoration before production. Server identity checks and profile RLS are implemented. Follow the [security validation guide](development/SECURITY_VALIDATION.md) before publication.

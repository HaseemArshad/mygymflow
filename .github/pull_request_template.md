## Summary

What problem does this solve and why? Use synthetic data only in examples, screenshots and logs. Remove sensitive metadata. Mark inapplicable sections N/A with a reason.

## Related milestone or deliverable

Link the task or plan section and list acceptance criteria.

## Implementation changes

List significant changes, trade-offs and any related ADR.

## Testing and validation

List commands or manual steps, expected and observed results, and skipped or failing checks. Include relevant devices, CI and preview results.

## Screenshots or UI changes

Describe visual and accessibility changes. For UI work attach synthetic evidence for mobile and desktop where applicable.

## Database and migration changes

Identify versioned migrations, data impact, RLS changes, development verification and backup or recovery steps. Document any required remote approvals.

## Security and privacy considerations

Describe trust boundaries, authorization tests, secret handling, logging and environment separation.

## Known limitations

List remaining risks, blockers and follow-up work.

## Documentation updates

Link updated guides, progress notes and decisions.

## Review checklist

- [ ] Scope matches the deliverable and each acceptance criterion has evidence.
- [ ] Reviewed the full diff, staged files before commit and available secret scan results. No credentials, private exports or real personal records appear anywhere.
- [ ] Relevant checks and previews reviewed. Failures and missing coverage are visible.
- [ ] For UI changes, checked mobile layout, keyboard access and accessibility.
- [ ] For personal data changes, verified owner access and anonymous and second-user denial, including writes.
- [ ] For migrations, tested in isolated development and reviewed recovery steps.
- [ ] Updated the handoff and affected documentation.
- [ ] Developer reviewed and approved the final changes before merge.

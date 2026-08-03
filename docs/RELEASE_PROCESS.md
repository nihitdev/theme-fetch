# Release process

1. Confirm CI passes on `main`.
2. Complete the relevant `docs/VISUAL_QA.md` matrix.
3. Update `CHANGELOG.md` and theme metadata version.
4. Run `npm run check` and review `npm run metrics`.
5. Create an annotated `vMAJOR.MINOR.PATCH` tag.
6. Push the tag. The release workflow validates and packages stable assets.
7. Verify the attached stable theme imports the matching tag.
8. Publish compatibility notes and known issues.

For rollback, direct users to the previous release asset and revert the
regressing change on `main`. Never reuse or move a published version tag.

Use semantic versions: patch for compatibility fixes, minor for additive visual
features or variables, and major for breaking public-variable changes.

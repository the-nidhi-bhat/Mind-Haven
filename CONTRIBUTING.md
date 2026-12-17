# Contributing to Mindful Haven

Start from the active migration branch while the TypeScript port is under review. Follow the [setup guide](README.md#getting-started) with Node 24. Keep Gemini disabled for routine testing.

1. Create a branch for a single change. Keep browser logic in typed modules and page markup in TSX.
2. Use fictional records. Keep credentials, personal journals and identifiable screenshots out of commits.
3. Run `npm run check:source`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` and `npm run test:e2e`. Install Playwright browsers first with `npx playwright install`.
4. Describe the change and any untested paths. For UI fixes, attach desktop and mobile comparisons using synthetic content.
5. Credit third-party material and include its license. Submit only work you have permission to contribute under the [MIT license](LICENSE).

For vulnerabilities, use the [security reporting guide](SECURITY.md).

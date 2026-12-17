# TypeScript migration

The original static site remains on [the backup branch](https://github.com/the-nidhi-bhat/Mind-Haven/tree/backup/pre-migration-c16c2a0). The migration removes duplicate HTML, JavaScript and stylesheets at the root. Existing HTML bookmarks are redirected by Next.js.

| Source | Before this conversion | After |
|---|---:|---:|
| App Router pages | 34 | 34 |
| Standalone HTML pages | 34 | 0 |
| JavaScript files in public/controllers | 33 | 0 |
| Runtime controller loader | 1 | 0 |

The tracked tree has 45 TS files, 36 TSX files and 35 CSS files. The remaining ESLint configuration uses MJS. No Linguist overrides are used. GitHub computes the repository language bar from the default branch.

## Implementation

React owns landing navigation, theme subscriptions and box breathing state. The other interactive views import typed functions from src/features through a shared mounting hook. Actions use direct references. The Firebase compatibility libraries still load from Google if configured. The chatbot keeps its local dictionary and the existing protected demo API.

Several modules still create DOM elements, write HTML and register document listeners. They rely on full document navigation for isolation. Review lifecycle cleanup, stored content rendering and account separation before expanding access. Keep sample data fictional.

## Reproduce the checks

Run `npm ci` with Node 24 and follow the [test procedure](TESTING.md). The source audit runs as part of `npm test`. It detects standalone JS and HTML in the application tree, former controller paths, dynamic handler dispatch and TypeScript suppression directives. It does not prove runtime correctness. See [test results](TEST_REPORT.md).

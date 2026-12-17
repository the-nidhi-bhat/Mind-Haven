# TypeScript migration

> Historical migration snapshot. The text-only release retires the dictionary and chatbot audio. See [current behavior](GEMINI_INTEGRATION.md) and [release checks](../README.md#validation).

The original static site remains on [the backup branch](https://github.com/the-nidhi-bhat/Mind-Haven/tree/backup/pre-migration-c16c2a0). The migration removes duplicate HTML, JavaScript and stylesheets at the root. Existing HTML bookmarks are redirected by Next.js.

| Source | Before this conversion | After |
|---|---:|---:|
| App Router pages | 34 | 34 |
| Standalone HTML pages | 34 | 0 |
| JavaScript files in public/controllers | 33 | 0 |
| Runtime controller loader | 1 | 0 |

The application uses TSX pages, typed feature modules, scoped calendar CSS and prefixed Tailwind utilities. Only PostCSS and ESLint configuration use MJS. See the [source audit](STACK_AUDIT.md) for counts. No Linguist overrides are used. GitHub computes the repository language bar from the default branch.

## Implementation

React owns landing navigation, dashboard rendering, theme subscriptions and box breathing state. The other interactive views import typed functions from src/features through a shared mounting hook. Actions use direct references. Google popup sign-in imports the modular Firebase SDK after the user selects Google. No compatibility script is injected. The chatbot keeps its local dictionary and the existing protected demo API.

Several modules still create DOM elements, write HTML and register document listeners. They rely on full document navigation for isolation. Review lifecycle cleanup, stored content rendering and account separation before expanding access. Keep sample data fictional.

## Reproduce the checks

Run `npm ci` with Node 24 and follow the [test procedure](TESTING.md). The source audit runs as part of `npm test`. It detects standalone JS and HTML in the application tree, former controller paths, dynamic handler dispatch and TypeScript suppression directives. It does not prove runtime correctness. See [test results](TEST_REPORT.md).

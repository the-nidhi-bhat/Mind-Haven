# Migration progress

> Historical migration snapshot. The text-only release retires the dictionary and chatbot audio. See [current behavior](GEMINI_INTEGRATION.md) and [release checks](../README.md#validation).

## Main branch audit from 72f9b1e

- [x] Confirmed the merged tree has 34 TSX page modules and no old HTML or JavaScript pages. Earlier controller counts below describe historical checkpoints.
- [x] Removed the unreferenced style.css, Firebase compatibility loader and forced Home reload. Added the modular Google provider, React calendar and Bubble Pop cleanup.
- [x] Verified the production CSS output contains prefixed utilities and scoped module names without Preflight.
- [x] Clean install, build, source audit and 16 unit checks passed.

- [x] Corrected CSS type generation on fresh checkout, game audio capability detection and timer hit testing. The eight targeted checks passed. All seven Mermaid diagrams rendered locally.
- [x] Completed 340 offline dimension and pixel comparisons. See [route matrix](STACK_AUDIT.md).
- [ ] Verify online assets, physical speech and sound, Firebase, hosted deployment and live provider eligibility before public release.

## Prior checkpoints

The TypeScript source conversion supersedes the earlier 33-controller checkpoint. All 34 pages have TSX routes. The production source no longer loads scripts from public/controllers. See [source changes](MIGRATION_REPORT.md) and [test evidence](TEST_REPORT.md).

## Open checks

- Verify Firebase configuration and Google login on an authorized test domain.
- Check microphone and audio behavior on real devices and test with online fonts and external media.
- Review account data isolation and direct DOM rendering before using anything beyond fictional data.
- Refresh academic PDF and Word drafts after acceptance. The current exports describe the earlier checkpoint.
- Keep cloud chat off on public hosts. Verify the production environment separately.

## Earlier checkpoint log


- [x] Verified both upstream branches at c16c2a0f44256d95e80ea253c7c9ae68f2c2ee53. Main is unchanged.
- [x] Matched the two source briefs by SHA-256. Found 143 baseline images and resumed missing captures from the original archive.
- [ ] Check all viewport and theme combinations. Network resources are blocked in the capture harness.
- [ ] Finish typed route controllers and interaction tests.
- [ ] Verify Firebase web app configuration, Google provider and authorized domain. Original firebase-config.js is absent.
- [ ] Review visual differences, audit, reports, CI, preview and production before merging. Keep Gemini off on public hosts.
- [x] 340 baseline WebPs decoded and dimension checked. npm runtime audit reported zero vulnerabilities. Generated React routes, controller migration ongoing.
- [x] Ten Vitest route cases passed with SDK mocked. Localhost-only opt-in uses allowlisted prompts. Initial strict compiler run after authentication conversion produced no diagnostics. Browser verification pending.
- [x] Initial Next production build completed for 34 pages and API. First lint found ten anchor errors. Links corrected, recheck pending. Offline captures report missing external GSAP. Source pattern scan found no matching key formats in new source or Markdown.
- [x] Rebuilt after local dependency imports and Firebase load guard. Twelve browser checks passed across four projects. See TEST_REPORT.md.
- [x] Captured and linked 340 pairs. Replaced 40 original captures after identifying incomplete CSS loading. Interactive review still required.
- [x] Created 37-section report drafts, checked DOCX archive integrity and PDF generation bounds. Visual review pending.
- [ ] Convert remaining public/controllers JavaScript to typed React logic, isolate shared records, review all HTML insertion and complete feature coverage. Do not promote the current candidate.
- [x] Clean npm ci --prefer-online --no-audit succeeded after stale metadata failure. Separate npm audit found zero vulnerabilities.
- [x] Runtime uses typed record access and dictionary. Latest checks passed for typecheck, lint (66 warnings), 16 unit tests, 12 browser checks, production build and formatting.
- [x] Rendered all seven Mermaid diagrams locally. PDF 11 pages reviewed at thumbnail scale, DOCX 37 headings and five figures read back.
- [ ] Recheck final screenshots with online assets. Review residual controller JS, hardware behavior, remaining legacy injection sites, account lifecycle and external authentication before release. No production deployment.
- [x] Shared HomeLink resets the document between controller contexts. Expanded suite passed all 16 browser checks. Removed crisis click logging. Remaining 33 browser controller files require further migration.

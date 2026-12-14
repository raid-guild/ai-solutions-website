# Workflow-first landing page — draft audit

Scope: homepage and contact introduction only. Source files: `src/app/page.tsx`, `src/views/HomePage.tsx`, `src/components/HeroSection.tsx`, `src/components/WorkflowLandingSections.tsx`, `src/views/ContactPage.tsx`. See JSON for content fingerprint and validation evidence.

Outcome: warning; ready for code review only. Deployment remains gated on dependency security triage and explicit release approval. Updated reader-facing source fingerprint is recorded in JSON.

Final metadata revision: copy tests 3/3, lint, TypeScript and production build passed. Built initial HTML has exactly one canonical, matching og:url at https://ai.raidguild.org/, and no noindex. Source fingerprint matches. Visible copy/layout unchanged from previous browser checks. Security follow-up: https://github.com/raid-guild/ai-solutions-website/issues/30.

Validation: 3/3 copy regression tests, lint, TypeScript and production build (9/9 generated static pages) passed. Chromium at 390px and 1440px: response 200, one H1, no horizontal overflow, introductory CTA reaches existing /contact form. Initial HTML contains the engineering offer, examples and FAQs. Screenshots captured locally; no real form submission. Browser and preview server closed. First check attempt lacked dev dependencies and failed; clean npm ci --include=dev resolved the environment before successful rerun. Existing Browserslist data warning remains.

- Home title, description, Open Graph and Twitter descriptions now describe both engagement paths.
- Native headings, visible FAQs and clearly labeled illustrative workflows; no invented case studies, prices or quantified results. No new FAQ schema emitted.
- Existing `/contact` form and `/offerings` detail route retained. The free 20-minute introduction is separate from the existing Bootstrap readiness conversation and delivery schedule.
- Owner approved ai.raidguild.org: homepage canonical and Open Graph URL now use https://ai.raidguild.org/. No host migration or redirects changed.
- Owner accepted the introductory offer and rendered-page review, recorded in PR #29 comment 7711082736. No evidence section fabricated.
- Contact API, delivery credentials, pricing, dependency versions and tracking scripts unchanged. No real inquiry submitted.
- Production-only audit: 17 vulnerable packages (2 critical, 13 high, 2 moderate). Critical Next.js image-processing advisories require remediation or documented security-owner applicability assessment before release; Windows-specific Next.js and cross-spawn findings also need triage. Linux alone does not clear image-processing issues. Dependency manifests unchanged; handle upgrades in a separate security PR, without blind forced major upgrades.

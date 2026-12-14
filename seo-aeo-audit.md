# Workflow-first landing page — draft audit

Scope: homepage and contact introduction only. Source files: `src/app/page.tsx`, `src/views/HomePage.tsx`, `src/components/HeroSection.tsx`, `src/components/WorkflowLandingSections.tsx`, `src/views/ContactPage.tsx`. See JSON for content fingerprint and validation evidence.

Outcome: blocked for publication, suitable for draft review.

Validation: 3/3 copy regression tests, lint, TypeScript and production build (9/9 generated static pages) passed. Chromium at 390px and 1440px: response 200, one H1, no horizontal overflow, introductory CTA reaches existing /contact form. Initial HTML contains the engineering offer, examples and FAQs. Screenshots captured locally; no real form submission. Browser and preview server closed. First check attempt lacked dev dependencies and failed; clean npm ci --include=dev resolved the environment before successful rerun. Existing Browserslist data warning remains.

- Home title, description, Open Graph and Twitter descriptions now describe both engagement paths.
- Native headings, visible FAQs and clearly labeled illustrative workflows; no invented case studies, prices or quantified results. No new FAQ schema emitted.
- Existing `/contact` form and `/offerings` detail route retained. The free 20-minute introduction is separate from the existing Bootstrap readiness conversation and delivery schedule.
- Both ai.raidguild.org and raidguild.ai returned 200 with the existing homepage during preflight. Canonical-host ownership/redirect policy requires owner confirmation; no domain changes made.
- Owner must approve custom engineering positioning, free introductory-call availability and final copy/layout before release. No evidence section fabricated.
- Contact API, delivery credentials, pricing, dependency versions and tracking scripts unchanged. No real inquiry submitted.
- Follow-up: choose canonical host and review dependency advisories independently before release.

# Workflow-first landing page — release audit

Outcome: warning (no blocking content/security findings). Owner approved the free introduction, canonical host, rendered page, merge and production release. Exact source/package fingerprint is recorded in JSON. Actual production receipt must still be verified after merge.

Validation: five tests pass, including Zod 4 contact coercion and invalid fields; lint, TypeScript and Next 15.5.29 build pass. Chromium at 390px and 1440px verifies one H1, no horizontal overflow, approved homepage canonical and contact form navigation. Invalid API input returns 400 without notifications. Browser and temporary server closed.

Security issue #30: npm audit now reports zero vulnerabilities across production and development dependencies. Compatible lockfile updates include Next 15.5.29. Zod 4.6.7 and resolvers 5.9.2 required an explicit timestamp input type. PostCSS and typography selector parser overrides remove vulnerable nested versions without a Next major upgrade. Full email/Discord delivery was not exercised.

Title/description cover both offers. Homepage canonical and og:url are https://ai.raidguild.org/. Native headings and visible FAQs remain in initial HTML; no invented metrics, client evidence, prices or maintenance commitments. No new JSON-LD; article dates/author markup is not applicable to this service page. No domain migration or unrelated service changes. Site-wide duplicate host policy remains outside scope.

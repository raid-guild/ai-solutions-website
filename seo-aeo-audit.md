# Technical SEO/AEO audit

Outcome: **blocked for current revision pending full validation**. This bounded update changes only the Organization description to the exact owner-supplied wording and adds `https://ai.raidguild.org/` to `sameAs`. Shared Organization ID, root URL and WebSite publisher reference are unchanged. No client quotes, ownership/start-time terms, crawler settings, dates, images or other site copy changed.

Current source `src/lib/site-identity.ts` SHA256: `64f98e108f82bc1f4252d1e80c951699bba22842e9c293f35c969a905f77792d`. `node --test tests/site-identity.test.mjs tests/workflow-copy.test.mjs` passed 5/5; `git diff --check` passed. Full lint, build, rendered JSON-LD and production checks remain pending. Source checks do not establish publication readiness or improved AI-search visibility.

## Prior release evidence (not current revision validation)

The notes below describe the previous technical SEO release, not checks rerun for this entity update.

Sitemap includes the three requested routes without fabricated dates; robots references it. Offerings/contact have canonical and Open Graph metadata; 404 is noindex. Homepage structured data shares the main RaidGuild identity including its published additional fields. Visible copy links to the collective and distinguishes the call lengths. No client outcomes or commercial commitments added.

Validation: `npm run lint`, `tsc --noEmit`, `node --test tests/*.test.mjs`, `npm run build`, `node tests/seo-http.mjs`. HTTP script checks production output and runtime Chromium at mobile/desktop widths when available.

## Remaining checks

- Redirect is Next.js application-level, not hosting edge. Operator can move it to edge; verify live root, offerings, contact and query strings return 301/308 to matching canonical URLs after deployment. No Railway or DNS configuration changed.
- Main website follow-up: replace homepage `https://raidguild.ai` with `https://ai.raidguild.org/`; replace the AI-workflows page link `https://raidguild.ai/offerings` with `https://ai.raidguild.org/offerings`.
- Verify live sitemap/robots/raw metadata after deployment, then indexing in Search Console. AI-search visibility not measured.
- Existing service copy preserved; no prose copied from the main AI-workflows page. Approved project proof remains separate.
# Merge verification — 2026-12-31

Current source `4137783a09fd55073662c06e8cb09fe9f2aab8ab`: five tests, full lint, TypeScript and production build pass. Parsed generated homepage JSON-LD verifies the exact approved entity description, shared Organization ID and AI sameAs. Offerings/contact self-canonicals remain intact. Clean include-dev installation was required; initial commands before installation finished were discarded, not counted as passes. No visual comparison (JSON-LD-only change), no parity or live deployment claim. Owner authorized merge; audit outcome warning with no remaining blocking source findings. The draft-stage notes below are historical and superseded by this entry.


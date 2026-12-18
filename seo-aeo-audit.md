# Technical SEO/AEO audit

Outcome: warning; owner authorized fixes, merge and deployment. Exact source fingerprint and ordered file list are in `seo-aeo-audit.json`. Both legacy host names are covered by the redirect rule; production verification follows deployment.

Sitemap includes the three requested routes without fabricated dates; robots references it. Offerings/contact have canonical and Open Graph metadata; 404 is noindex. Homepage structured data shares the main RaidGuild identity including its published additional fields. Visible copy links to the collective and distinguishes the call lengths. No client outcomes or commercial commitments added.

Validation: `npm run lint`, `tsc --noEmit`, `node --test tests/*.test.mjs`, `npm run build`, `node tests/seo-http.mjs`. HTTP script checks production output and runtime Chromium at mobile/desktop widths when available.

## Remaining checks

- Redirect is Next.js application-level, not hosting edge. Operator can move it to edge; verify live root, offerings, contact and query strings return 301/308 to matching canonical URLs after deployment. No Railway or DNS configuration changed.
- Main website follow-up: replace homepage `https://raidguild.ai` with `https://ai.raidguild.org/`; replace the AI-workflows page link `https://raidguild.ai/offerings` with `https://ai.raidguild.org/offerings`.
- Verify live sitemap/robots/raw metadata after deployment, then indexing in Search Console. AI-search visibility not measured.
- Existing service copy preserved; no prose copied from the main AI-workflows page. Approved project proof remains separate.

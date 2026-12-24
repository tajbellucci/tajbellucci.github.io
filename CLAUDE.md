# Rules for anyone publishing from this repo

Quill is a separate, live product. It uses `quill/`, `functions/`, the Cloudflare Pages project `quill-ielts`, its D1 database, and the addresses `quill.verticalguild.com` and `app.quill.verticalguild.com`.

When publishing any other Vertical Guild or personal site:

1. Do not edit, move, delete, rebuild or overwrite anything listed above.
2. Never upload a full local copy over this repo, and never force push. Pull first, then stage only the folders of the site you changed (never `git add -A`).
3. Before pushing, run `git diff --cached --stat`. If `quill/` or `functions/` appears, stop and unstage it.
4. Do not deploy another site to the `quill-ielts` project, and do not change its DNS records, settings or database.
5. Change Quill only when Taj asks for a Quill change and approves publishing it.

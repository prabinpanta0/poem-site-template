# Make it yours: setup in about 30 minutes

This template is a personal site for a writer who also builds software:
poems that readers can fork into their own versions, a Work page,
an About page, an RSS feed, and a dashboard (Pages CMS) for publishing
without touching code. It is built with Astro and Svelte and hosted
free on Cloudflare Pages. Poems are designed to be published under
CC BY-SA 4.0, and every poem page links the licence.

You need three free accounts: GitHub, Cloudflare, and Pages CMS
(free while developing; check current pricing for production use).
No database, no server to maintain.

## 1. Put the code on your GitHub

Create a new repository on your GitHub account and push this code to it,
or use GitHub's "use this template" flow if published that way. Rename
the repository to poem-site or anything you like.

## 2. Make the words yours

- `src/data/site.json`: your name, bio, email, GitHub links, and your
  Patreon URL (leave empty to hide the Patreon section).
- Sample content ships in `src/content/` (one sample poem, project,
  role, and degree). Edit or delete them, through the dashboard in
  step 5 or directly in the files. Content files are plain YAML:
  `title`, `body`, optional `date`, `draft`, and an optional
  `collection` slug for grouping poems into a book.
- The sample poem file name is a date plus slug, for example
  `2026-01-01-sample-poem.yml`. Pages CMS creates new files in the
  same pattern automatically.

## 3. Deploy on Cloudflare Pages

Connect the GitHub repository in Cloudflare Pages (Workers and Pages,
Create, Pages, Connect to Git). Production branch `main`, build command
`npm run build`, output directory `dist`. Every push then deploys
automatically. There is also a full deploy guide in `README.md`,
including the manual Wrangler fallback.

## 4. Switch on the fork form (optional but recommended)

Reader versions ("Make it yours" on each poem page) post to
`functions/api/fork.js`, a Cloudflare Pages Function. It needs two
environment variables in the Pages project settings (never commit
their values):

- `GITHUB_TOKEN`: a fine-grained GitHub token for this repository with
  Contents read and write permission only. The function commits reader
  versions as draft files on the main branch; drafts never render.
- `GITHUB_REPO`: `owner/repository` of this site's repository.

Without both values the endpoint answers 503 and the form falls back
to copy-or-email. The function validates its input (slug pattern,
field allowlist, size limits) and fails closed.

For the hidden owner page at `/studio`, set `STUDIO_PASSWORD` as a
Pages secret. The page stays locked while it is unset (fail-closed).

## 5. Connect Pages CMS

Connect the repository in Pages CMS (app.pagescms.org). The collections
are already configured in `.pages.yml`: poems, versions, projects,
experience, education, creators. Review reader drafts there (or on
`/studio`): publish by turning Draft off, reject by deleting the file.
Originals are never modified by versions.

## 6. Own domain (optional)

Attach your domain in the Pages project (Custom domains). Update
`site` in `astro.config.mjs` to your URL so the sitemap, RSS, and
social previews use it, then rebuild by pushing.

## Support and services

Patreon is the payment rail this template's author uses (payouts to
Nepal by bank transfer); the Support page has a Patreon section that
appears when `patreonUrl` is set in `site.json`, plus optional paid
one-month job offers you can edit to your own prices. If you would
rather the whole setup be done for you, commission terms are on the
author's site (see the repository homepage or the Support page of the
live example site).

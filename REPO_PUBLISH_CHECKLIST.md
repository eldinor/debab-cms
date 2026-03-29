# Repo Publish Checklist

## Before pushing the repository

- Confirm `.gitignore` is present so `node_modules`, `dist`, and `.astro` are not committed.
- Review `public/admin/config.yml` and confirm the GitHub backend values are correct for `eldinor/debab-cms`.
- Decide how Decap CMS will authenticate:
  - GitHub backend with OAuth for production
  - `local_backend: true` for local-only editing during development
- Confirm the default branch name you plan to publish from, usually `main`.
- Review all content in `src/content/blog` and `src/content/pages` for anything that should stay private.
- Review all demo assets in `public/uploads` and make sure they are OK to publish publicly.
- Verify package metadata in `package.json` if you want to make the repo public or reusable by others.

## Checks to run before publish

```bash
npm install
npm run check
npm run build
```

## CMS-specific follow-up

- `public/admin/config.yml` is already pointed at `eldinor/debab-cms`.
- `local_backend: true` is enabled for localhost editing.
- For local CMS editing, run `npm run cms:proxy` and `npm run dev` together.
- Configure GitHub OAuth before expecting `/admin/` login to work in production.

## Deployment reminder

- `/admin/` now has an Astro page route.
- `/admin/config.yml` now has an Astro route as well.
- After deployment, verify:
  - `/`
  - `/blog/`
  - `/demos/`
  - `/platform/`
  - `/about/`
  - `/admin/`

## Suggested first commit contents

- source files in `src/`
- public assets in `public/`
- `package.json` and `package-lock.json`
- Astro and TypeScript config files
- `.gitignore`
- this checklist

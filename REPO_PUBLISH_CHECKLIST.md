# Repo Publish Checklist

## Before pushing the repository

- Confirm `.gitignore` is present so `node_modules`, `dist`, and `.astro` are not committed.
- Review `public/admin/config.yml` and replace placeholder/backend values with your real publishing setup.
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

- If using GitHub auth, switch `backend.name` from `git-gateway` to `github`.
- Set the real repo value in `public/admin/config.yml`.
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

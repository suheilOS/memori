# memori

Solo monorepo for a Cloudflare Workers deployment with:
- `api/` (Worker backend with Wrangler/Hono)
- `frontend/` (Vite + React app)

## Git workflow

- Default branch: `main`
- Branch naming:
  - `feat/<short-name>`
  - `fix/<short-name>`
  - `chore/<short-name>`
- Commit format (Conventional Commits):
  - `feat: ...`
  - `fix: ...`
  - `chore: ...`
  - `docs: ...`
- Before merging to `main`, rebase your branch on top of latest `main`.

## Initial setup

```bash
git init -b main
```

## Daily flow

```bash
git switch -c feat/my-change
# work and commit
git fetch origin
git rebase origin/main
git switch main
git merge --ff-only feat/my-change
```

## Release tagging

Use semantic version tags:

```bash
git tag v0.1.0
git push origin v0.1.0
```

## Cloudflare deployment

Deploy API worker from `api/`:

```bash
cd api
npm run deploy
```

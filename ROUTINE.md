# Standing routines — Clear Sky Windows

## Where this lives
- Repo: https://github.com/clearskywindows0-ship-it/clearskywindows (client owns it; user BarneyBoy232 pushes as collaborator). Commit identity: Clear Sky Windows <clearskywindows0@gmail.com> (repo-local).
- Host: unknown — not created yet (will be the CLIENT's Vercel account)
- Live at: unknown — client's domain not known yet (do NOT assume a zenithurl.com subdomain; this is a client site)
- Backend: none yet — enquiry management + admin dashboard planned; provider and project id unknown
- Code: this folder. Node used to build: v24 (npm 11). No `engines`/.nvmrc pinned yet.
- NEVER create anything on the user's own GitHub/Vercel. The Vercel MCP connector in this session is the user's account — do not use it for this project.
- Git global identity on this machine is the user's. Commit 21030b0 was authored as `Clear Sky Windows build <build@localhost>` (a placeholder, not the user and not the client). Set a repo-local identity (`git config --local user.name/user.email`) once the client's details are known, before the first push.

## Routines

- **`npm run build` passes** — whenever any src file, index.html, public/ or config changed.
  Verify: build exits 0 and dist/ contains index.html + assets.

- **Secret scan before any push** — before every push/deploy.
  Verify: `git ls-files` + the diff being pushed grepped for keys/tokens/private keys/DB URLs; `.env*` confirmed ignored (`git check-ignore -v .env .env.local`); nothing found.

- **Commit identity check before any push** — before every push to the client's repo.
  Verify: `git log --format='%an <%ae>' origin/main..HEAD` shows only the agreed identity (not the user's personal email, not build@localhost once a real identity is set).

- **Push to GitHub (client's repo)** — whenever any file changed this chat. Unblocked 2026-12-14.
  Verify: `git status` clean, `git ls-remote origin main` hash equals local HEAD.

- **Vercel deploy green (client's Vercel account)** — after every push. BLOCKED until linked.
  Verify: latest deployment Ready, live URL serves the new build (asset hash in served index.html matches local dist/index.html).

- **Client domain serves the site over HTTPS** — after every deploy, once a domain is attached. BLOCKED until domain known.
  Verify: `curl -sI https://<domain>` returns 200 and the served index.html references the current asset hashes.

## To add when the backend (enquiries + admin dashboard) arrives
- Fill in `Backend:` above with provider + project id (on the client's account).
- `.env.example` listing every env var the code reads (names only) — routine: update whenever code reads a new `import.meta.env.*` / server env var. Verify: grep of env reads in src/api matches .env.example.
- Same env vars set in the client's Vercel project (Production + Preview). Verify: Vercel env list names match .env.example.
- Security/database rules (Firestore rules or Supabase RLS) deployed whenever changed. Verify: deployed rules match the file in the repo; anonymous read of enquiries is denied.
- Admin account(s) creation documented (how the owner logs in) — anything clicked in a dashboard must be written in README.
- Running cost: the public form should be one write per submission (scales with enquiries, fine on free tiers). Watch the admin dashboard — a live listener/poll over all enquiries reads every document per open, which scales with data; paginate. Add spam protection (rate limit / captcha) so bots cannot burn the write quota or flood the inbox. If enquiry notifications use an email API, note its monthly send cap.

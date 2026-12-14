# Standing routines

- `npm run build` passes — whenever any src file changed.
  Verify: build exits 0.

- Push to GitHub (client's repo) — whenever any file changed this chat. BLOCKED until repo exists + access set up.
  Verify: `git status` clean, commit visible on remote.

- Vercel deploy green (client's Vercel account) — after every push. BLOCKED until linked.
  Verify: latest deployment Ready, live URL serves new build.

## Where it lives
- Code: this folder. Repo: not yet (client's GitHub). Host: not yet (client's Vercel).
- NEVER create anything on the user's own GitHub/Vercel. The Vercel MCP connector in this session is the user's account — do not use it for this project.
- Git global identity on this machine is the user's — set a repo-local identity once the client's details are known.

# Shreya Reddy Alluri — Portfolio

Next.js static site plus one small Cloudflare Worker. Readable by people and by AI assistants.

| Path | What it is |
| --- | --- |
| `data/profile.js` | **All content.** Edit this file only |
| `app/` | The page |
| `worker/` | `/api/contact` (Telegram) and `/api/mcp` (read-only MCP server) |
| `lib/fit.js` | Job fit keyword matching, shared by page and MCP |

## Run

```bash
npm install
npm run dev       # page only
npm run preview   # page and API, as in production
npm test && npm run lint && npm run build
```

## Deploy (Cloudflare Workers, free plan)

1. Create a Cloudflare account, then **Workers & Pages → Create → Import a repository** and pick this repo.
2. Name the project `shreya-portfolio` (must match `wrangler.jsonc`). Build command `npm run build`, deploy command `npx wrangler deploy`.
3. After the first deploy, add the **build** variable `NEXT_PUBLIC_APP_URL` with your site URL, then redeploy.
4. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` as **secrets** under the Worker's settings.

Each push to the production branch then deploys itself.

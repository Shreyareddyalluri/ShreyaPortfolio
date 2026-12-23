# Shreya Reddy Alluri — Portfolio

Built with Next.js. Readable by people and by AI assistants.

- **Fit check:** paste a job description and see evidence and gaps. Keyword matching in the browser, no model and no API cost.
- **MCP server** at `/api/mcp` (read-only): `get_profile`, `find_evidence`, `check_job_fit`.
- **Machine-readable profile:** `/llms.txt`, `/profile.json`, schema.org data.

## Run

```bash
npm install
npm run dev
npm test && npm run lint && npm run build
```

Edit all content in `data/profile.js`. Set the variables in `.env.example`, including `NEXT_PUBLIC_APP_URL`, before deploying.

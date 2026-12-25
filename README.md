# mandalmanish.com

My portfolio: plain HTML and one CSS file, no build step. Served by a Cloudflare Worker (static assets).

- `site/index.html`: home (work, earlier work, case studies, experience, contact)
- `site/work/`: case studies (Earshot latency, production RAG at Revalgo)
- `site/assets/`: videos, posters, screenshots
- Every number carries a label: in production, measured, simulated or synthetic data.

Preview: `cd site && python3 -m http.server 8090`, then open http://127.0.0.1:8090 (add `?theme=light` or `?theme=dark`).
Deploy: `npx wrangler@4 deploy`.

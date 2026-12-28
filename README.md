# Kalana Hewapathirana - Portfolio

A responsive, accessible portfolio presenting Kalana's work across AI/ML, full-stack development, and computing education, with Learnova AI Lab for educational tools and interactive experiences.

## Highlights

- SimpleMS project story at `/#simplems` with an interactive bakery order example, followed by Learnova CodeQuest and selected GitHub projects
- Direct links to GitHub, LinkedIn, Medium, and Hugging Face
- Responsive dark/light design
- Project filters for AI/ML, engineering, and education
- Interactive AND-gate demo inspired by LogicLab
- Learnova AI Lab at `/lab/`, a featured CodeQuest lesson followed by Digital Village 3D, LogicLab and Protocol Explorer
- Self-hosted DM Sans body text and Space Grotesk headings, responsive mobile navigation, and light/dark themes
- Content remains visible without JavaScript; preference storage is optional
- No build step or runtime dependency
- Semantic HTML, keyboard-friendly controls, and reduced-motion support
- SEO metadata and structured person data

## Run locally

Open `index.html` directly, or serve the directory:

```bash
python3 -m http.server 8000
```

Alternatively, use `npx serve .` if Node.js is available.

Fonts are included in `assets/fonts/` under their accompanying SIL Open Font
Licenses (Fontsource packages, version 5.3.0). No external font request or build
step is required. The About section uses a locally hosted WebP portrait with a
monogram fallback.

Visit `/lab/` on the same server to browse Learnova AI Lab. Shared theme, navigation,
and footer behavior lives in `site.js`; portfolio filters and the AND-gate demo
live in `script.js`. The lab's screenshots are served locally, and application/source links open
Digital Village, LogicLab, Protocol Explorer, and Learnova CodeQuest separately without embedding the apps.

Learnova AI Lab: *Explore. Interact. Understand.*

An educational platform creating AI-powered tools and interactive experiences to make complex concepts easier to understand.

Vision: To make learning accessible, engaging, and practical for every learner.

## Deploy with GitHub Pages

1. Create a repository named `kaan84k.github.io`.
2. Add these files to the repository's `main` branch.
3. In **Settings → Pages**, select **Deploy from a branch**, then choose `main` and `/ (root)`.
4. The site will be available at `https://kaan84k.github.io/`.

## Featured projects

- SimpleMS - retail sales, wholesale orders and production planning
- Learnova CodeQuest - block programming, pseudocode and Python
- B&B CashDesk - café cashbook, cash flow, cheque tracking, and financial reports
- Sri Lanka Anti-Corruption Dashboard
- VarRegistry
- AWS Practice Exam Console
- Kaan Kapruka Agent
- LogicLab
- Mini RAG System (Movie Plots)
- Career AI
- Spectrum of Theravāda Buddhism
- Sinhala Speech-to-Text
- SLT Bug Analytics Dashboard

Update the project selections and copy as the portfolio evolves. The hero downloads `Kalana-Hewapathirana-CV.pdf`. The five project links in the PDF use the section IDs in `case-studies.html`.

## License

Personal portfolio source. Content and identity remain the property of Kalana Hewapathirana.

## AI discovery

Publish the static files as usual on GitHub Pages. Keep portfolio.md, lab/lab.md and llms.txt in sync with the HTML. Update sitemap.xml dates when a page changes meaningfully. The crawler signals allow search and AI input and leave training unspecified.

For a Node 22+ deployment run `node server.mjs` (defaults to http://127.0.0.1:8080). Set PUBLIC_ORIGIN to the public HTTPS origin behind your reverse proxy and set HOST and PORT as needed. Forward Accept and respect Vary. Update the canonical URLs, discovery files and hosting disclosure if moving domains.

Only the Node server provides Accept-based Markdown, HTTP Link headers, the discovery card at /.well-known/mcp/server-card.json and the read-only MCP endpoint at /mcp. GitHub Pages serves direct Markdown links and supports the browser tools in WebMCP-enabled browsers.

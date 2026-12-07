# ForgeDraft Solutions — Studio Website

Next.js web application for **ForgeDraft Solutions**, showcasing five core studio divisions:
1. **Web, App & Extension Development**
2. **AutoCAD & Technical Drafting**
3. **Workflow Automation & IT Systems**
4. **Academic & Technical Writing Solutions**
5. **Video Editing & Brand Media**

## Quick Customization

| What | Where |
| --- | --- |
| Company copy, services, case studies & contact details | `content/site.ts` |
| Media & showcase assets | `public/images/` |
| Theme colors (`--accent`, `--accent-ink`) & fonts | Top of `app/globals.css` |

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deploy on Vercel

1. Push this folder to a GitHub repository (excluding `node_modules` and `.next`).
2. Import the repository into Vercel and click **Deploy**.

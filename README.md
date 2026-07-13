# Unbound DAO

A Vite + React site with two pages:

- `/` — the public company site
- `/#/leadership` — the leadership login/dashboard portal

## Run locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Deploy to GitHub Pages

1. Create a GitHub repo named **exactly** `Unbound_DAO` (case matters — it
   must match `base` in `vite.config.js`). If you ever rename the repo,
   update that value to match.
2. Push this project to it:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/Unbound_DAO.git
   git push -u origin main
   ```
3. On GitHub: go to **Settings → Pages**, and under "Build and deployment"
   set **Source** to **GitHub Actions**. (You only need to do this once.)
4. That's it — the workflow in `.github/workflows/deploy.yml` will build
   and deploy automatically on every push to `main`. Check the **Actions**
   tab to watch it run.
5. Your site will be live at:
   `https://<your-username>.github.io/Unbound_DAO/`

## About the leadership portal's data storage

The leadership portal was originally built against Claude's artifact
sandbox storage API (`window.storage`). Outside that sandbox, this
project polyfills it with the browser's `localStorage` (see
`src/storage-shim.js`), so it works out of the box with **zero setup** —
but data is only saved on each visitor's own browser/device, not shared
across devices or synced anywhere. That's fine for trying things out or
personal use. If you later want real shared accounts (e.g. a leader logs
in from their phone and sees the same data as on their laptop), swap the
shim out for a real backend (Supabase, Firebase, or a small API).

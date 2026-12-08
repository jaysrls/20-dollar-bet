# 20 Dollar Bet

Pick a category, get random items one by one, and bet on them.
React + Vite, installable as a PWA, works offline. No backend, no storage.

## Run locally

Needs Node 22.12 or newer.

```bash
npm i
npm start      # opens the app in your browser
npm test       # checks all category files
```

To try the offline/PWA build: `npm run build && npm run preview`.

## Deploy to GitHub Pages

1. Create a repository on GitHub.
2. In the repository: **Settings → Pages → Source: GitHub Actions**.
3. In this folder (run `npm i` first, so `package-lock.json` exists and gets committed):

```bash
git init -b main
git add .
git commit -m "20 Dollar Bet"
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

The workflow tests, builds and publishes on every push to `main`.
The address is shown in the **Actions** tab.

## Install on iPhone

1. Open the Pages address in **Safari** while online.
2. Tap **Share → Add to Home Screen**.
3. Open it once from the home screen while still online, then it works offline.

After a new deploy: open the app online, close it completely, and open it again.

## Add categories or items

Each category is one file in `src/data/categories/`:

```json
{
  "name": "Raumstation",
  "emoji": "🚀",
  "items": ["Sauerstofftank", "Raumanzug", "Astronautenglace"]
}
```

Add a file (for example `27-raumstation.json`) and push. No code changes needed.
The number in the file name sets the order on the start screen.

## Good to know

- An item never repeats within a round.
- The history lives in memory only. If the app is closed (or iOS unloads it
  in the background), the round starts over.

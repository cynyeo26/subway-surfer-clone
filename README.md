# Runaway bun

A mobile-friendly, pixel-art endless runner for the cafe morning whim. Swipe a matcha bun between three lanes, collect cookies and finish six missions to earn 10% off one drink.

It is an installable progressive web app that also plays offline. It is a static site with no dependencies to install and no build step.

## Deploy to Vercel

1. Go to https://vercel.com/new and import this repository.
2. Keep the default settings (`vercel.json` already sets them) and select **Deploy**.

After that, every push to `main` deploys automatically.

## Run locally

```sh
python3 -m http.server 3000
```

Then open http://localhost:3000.

## Install it as an app

- **Android, Chrome and Edge:** select **Install app** on the title screen.
- **iPhone and iPad:** select **Install app** for the steps, or use Share, then **Add to Home Screen**. The home-screen app keeps its own storage, so stamps earned in the browser don't carry over.

Installing needs HTTPS (Vercel provides it) or `localhost`.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The whole game |
| `manifest.webmanifest` | App name, colours, icons and screenshots |
| `sw.js` | Offline support. Bump `VERSION` when you change a font or icon |
| `icons/` | App icons, including maskable ones for Android |
| `fonts/` | Bundled fonts, each with its SIL Open Font License |

## Controls

| Action | Touch | Keyboard |
| --- | --- | --- |
| Change lane | Swipe left or right | Left and right arrows, or A and D |
| Jump | Swipe up or tap | Up arrow, W or Space |
| Slide | Swipe down | Down arrow or S |
| Pause | Pause button | Esc or P |

## Where to change things

These are all in `index.html`:

- **Missions:** the `MIS` list
- **Speed:** the `const v=` line in `step`
- **Offer, address and hours:** search for `10% off` and `Dunbar Walk` (the offer is also in the page description)
- **Fonts:** the `--px`, `--body` and `--mark` variables. TAN Nimbus and Proxima Nova are named first, and free fonts are used until licensed files are added.

## How the reward works

Progress and the redeemed reward are saved in the player's browser with `localStorage`. The reward is limited to one per browser, but clearing browser data resets it. Enforcing the limit would need a server and a database.

# Shilpi

A creator- and viewer-owned alternative to YouTube, run as a worker
cooperative. Inspired by Nebula's creator-funded model, with a second tier
built on the PeerTube fediverse for open, general-purpose streaming.

## MVP scope

- **Curated tier** — a small roster of verified creators funded by member
  subscriptions, with a public revenue-share ledger. Mock data, mock
  subscribe flow (no real payments yet).
- **General tier** — a read-only window into the PeerTube fediverse. The
  server tries a live PeerTube instance (`PEERTUBE_INSTANCE` env var,
  defaults to `https://peertube.tv`) and falls back to sample federated
  content if that instance is unreachable.
- **Co-op page** — shows the monthly revenue split (creator pool / worker
  wages / infra / viewer dividend / reserve) and the three cooperative
  membership classes (workers, creators, viewers), each with a vote.

Design language is Apple's "Liquid Glass": translucent blurred panels,
specular highlights, squircle corners, over an animated colored-blob
background (`client/src/index.css`, `AmbientBackground.jsx`).

## Not in this MVP

- Real authentication, payments, or video upload/transcoding.
- Actual write-side federation (publishing back into the fediverse).
- Cooperative governance tooling (voting UI) — the co-op page is
  transparency-only for now.

## Running locally

```bash
# terminal 1
cd server && npm install && npm run dev   # http://localhost:5050

# terminal 2
cd client && npm install && npm run dev   # http://localhost:5173
```

The Vite dev server proxies `/api/*` to the Express server on 5050.

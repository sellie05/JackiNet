# JackiNet

A community-maintained local business directory for **Jacksonville, NC** and Onslow County.

Built with React + Vite (frontend) and Node.js + Express + SQLite (backend). Business data is sourced from [OpenStreetMap](https://www.openstreetmap.org) via the Overpass API, optionally supplemented by the Yelp Fusion API. No Google services are used.

---

## Features

- **Business directory** — search and filter by name, category, ZIP, or keyword
- **Map view** — Leaflet map showing all businesses as clickable pins (OSM tiles)
- **Business detail pages** — full info, embedded map, Yelp rating if available
- **Submit / Claim a listing** — form that writes to a pending review queue
- **Local SQLite cache** — Overpass + Yelp results cached for 24 hours; no repeated API calls
- **No tracking** — zero analytics scripts, tracking pixels, cookie banners, or Google services

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Routing | React Router v6 |
| Maps | Leaflet + react-leaflet (OSM tiles) |
| Backend | Node.js, Express |
| Database | SQLite via better-sqlite3 |
| Data | OpenStreetMap / Overpass API |
| Ratings | Yelp Fusion API (optional) |

---

## Prerequisites

- Node.js 18+ and npm
- A Yelp Fusion API key (optional, for ratings) — see below

---

## Setup

### 1. Clone the repository

```bash
git clone <repo-url>
cd JackiNet
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env`:

```
YELP_API_KEY=your_key_here   # optional — leave blank to skip Yelp enrichment
PORT=3001
```

### 3. Install dependencies

```bash
npm run install:all
```

This installs both the root (server) and client packages.

### 4. Start the development server

```bash
npm run dev
```

This starts both servers concurrently:
- **Backend** → `http://localhost:3001`
- **Frontend** → `http://localhost:5173`

Open `http://localhost:5173` in your browser.

> **First load note:** On the very first request, the server fetches all businesses from the Overpass API (OpenStreetMap). This can take 10–30 seconds. Subsequent requests use the 24-hour SQLite cache.

---

## Getting a Yelp API Key

1. Go to [https://www.yelp.com/developers](https://www.yelp.com/developers)
2. Log in or create an account
3. Click **Create App**
4. Fill in the form (any reasonable app name and description)
5. Copy your **API Key** from the app dashboard
6. Paste it into `.env` as `YELP_API_KEY=your_key_here`

The Yelp key is optional. Without it, the directory still works fully — businesses just won't have star ratings.

---

## Project Structure

```
JackiNet/
├── package.json          # Root — dev/build scripts, server deps
├── .env.example
├── server/
│   ├── index.js          # Express entry point
│   ├── db/
│   │   └── database.js   # SQLite schema + connection
│   ├── routes/
│   │   ├── businesses.js # GET /api/businesses, /api/businesses/:id
│   │   └── submit.js     # POST /api/submit
│   └── services/
│       ├── overpass.js   # Overpass API fetcher + normalizer
│       └── yelp.js       # Yelp Fusion API matcher
└── client/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── components/
        │   ├── Header.jsx
        │   ├── BusinessCard.jsx
        │   ├── CategoryFilter.jsx
        │   ├── SearchBar.jsx
        │   ├── MapView.jsx
        │   └── Pagination.jsx
        └── pages/
            ├── HomePage.jsx
            ├── BusinessDetailPage.jsx
            ├── SubmitPage.jsx
            └── AboutPage.jsx
```

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/businesses` | List businesses. Query params: `?search=`, `?category=`, `?zip=`, `?city=`, `?page=` |
| GET | `/api/businesses/categories` | Count by category |
| GET | `/api/businesses/map` | All businesses with lat/lon for map pins |
| GET | `/api/businesses/:id` | Single business detail |
| POST | `/api/submit` | Submit a new/claimed listing |
| GET | `/api/health` | Server health check |

---

## Building for Production

```bash
# Build the React frontend
cd client && npm run build

# Serve the built files from Express (or your own static host)
```

---

## Data Attribution

Business data is © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, licensed under the [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/).

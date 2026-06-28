# Deutschland Kompass AI

Your intelligent travel partner for discovering Germany, one personally curated journey at a time.

Deutschland Kompass AI is a Germany-only, AI-native trip-planning prototype. Instead of acting like a search engine, it behaves like a calm travel companion: it asks how you feel, when you can travel, and how far you want to go, then designs trips that fit your mood, weather, comfort level, budget, and travel style.

This is a portfolio prototype. It runs entirely on curated seed data and works with no API keys.

## What it does

- Guided AI Trip Architect flow with two paths: fixed dates or flexible.
- Conversational, one-question-at-a-time intake (mood, group, transport, distance, physical comfort, budget, weather sensitivity, result style).
- A transparent scoring engine that produces three differentiated plans: Best Match, Hidden Gem Route, and Comfort & Convenience, each with a "why this scored high" explanation.
- Rich itinerary pages: emotional hero, trip overview, day-by-day plan with rain and travel backups, hidden gems, must-see classics, a coordinate-based journey map, weather-aware planning, transport comparison, and a budget breakdown.
- An AI companion panel to adjust the plan ("make it cheaper", "use only Deutschlandticket routes", and more).
- Compare plans side by side, save plans locally, and reopen them later.
- A soft post-save flow: after saving, a calm success modal offers an editable Word (.docx) download of the full plan, an optional free-account placeholder, or "continue without account" (which keeps the trip in the browser). Plus gentle next steps: make it cheaper, more relaxed, a rainy-day version, a packing checklist, share, duplicate and compare, and personal notes.
- Germany-only guardrail that gently redirects non-German destinations.

## Tech

- Vite + React 18 + TypeScript
- Tailwind CSS (warm mahogany / cream / moss design system)
- Framer Motion for calm motion
- React Router
- localStorage for saved plans (no backend required)

## Run it

```bash
npm install
npm run dev      # http://localhost:3500
npm run build    # type-check + production build
```

## Architecture

```
src/
  types/                 # one shared type contract for the whole app
  data/
    destinations/        # 36 real German destinations as JSON batches
    destinations.ts      # assembles + types the dataset
    questionFlow.ts      # fixed and flexible question definitions
    pricingPlans.ts
    germanCities.ts
    sampleItineraries.ts
  lib/
    scoringEngine.ts     # transparent weighted matching + recommendation builder
    itineraryBuilder.ts  # generates a day-by-day plan from any destination
    costEstimator.ts
    geo.ts               # distance + travel-time estimation
    storage.ts           # saved-plan persistence
    adapters/            # tourism KG, OSM/Overpass, Wikimedia, weather, transport
  context/AppContext.tsx # preferences, recommendations, saved plans
  components/            # presentational + flow components
  pages/                 # home, plan, results, itinerary, pricing, saved, sources
```

### Data strategy

Every external data source is behind an adapter that works safely without credentials:

| Adapter | Purpose | Without a key |
| --- | --- | --- |
| Open Data Germany Tourism (KG) | Official POIs, sights, events | Curated seed data |
| OpenStreetMap / Overpass | POIs, viewpoints, trails, stations | Cached seed data (real query builder included) |
| Wikidata / Wikimedia Commons | Facts + freely licensed images | Attribution metadata travels with seed data |
| Weather (DWD / Bright Sky) | Weather-aware planning | Deterministic seasonal demo forecast |
| Transport (GTFS / Transitous / MOTIS / DB) | Germany-wide routing | Realistic demo estimates, clearly labelled |

Add a key in `.env` (see `.env.example`) to switch any adapter from "demo" to "live". Demo data is always labelled as such in the UI, and image credits (author, license, source) are shown wherever images are referenced. No copyrighted, scraped, or third-party-platform images are used.

### Scoring

Destinations are scored against the traveller's answers with transparent weights: mood 30, travel convenience 20, number-of-days fit 15, weather/season fit 15, group suitability 10, budget fit 5, hidden-gem/classic balance 5. Physical-comfort constraints (avoid steep, avoid heights, stroller-friendly, accessible) apply penalties, and a typed bucket-list idea boosts matching destinations.

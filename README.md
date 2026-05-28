# Smart City Traffic Management & Analytics Dashboard

Production-grade municipal control center UI for **Alpha Crossroad** — a simulated 4-way urban intersection with dynamic signal timing, emergency overrides, and live analytics.

## Stack

- **React 19** + **Vite 6**
- **Tailwind CSS 4**
- **Lucide React** icons

## Features

- Interactive 4-way intersection with traffic signals, countdown timers, and vehicle queue visualization
- Automated cycle: Green (30s) → Yellow (5s) → Red, alternating North–South and East–West
- Emergency manual override with 3s yellow clearance and automation pause/resume
- Real-time metrics, congestion bars, and scrollable event log

## Quick Start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/     UI modules (Intersection, Control, Metrics, EventLog)
  hooks/          useTrafficSystem — cycle logic & simulation
  utils/          Constants & signal color helpers
  App.jsx         Layout composition
```

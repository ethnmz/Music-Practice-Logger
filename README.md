# MusicLog

A personal practice tracker for musicians. Log your sessions, maintain streaks, track your repertoire, and visualize your progress over time.

---

## Prerequisites

You need **Node.js version 18 or higher** installed on your computer.

Download it here: https://nodejs.org

To check if you already have it, open a terminal and run:

```
node --version
```

If you see a version number like `v18.x.x` or higher, you are good to go.

---

## Setup

Open a terminal and run these commands one at a time:

```
git clone https://github.com/ethnmz/evan_musicLog.git
cd evan_musicLog
npm install
npm run dev
```

Then open your browser and go to:

```
http://localhost:5173
```

The app will be running. Keep the terminal window open while you use it.

---

## First-Time Setup

When you open the app for the first time, go to **Settings** (bottom of the left sidebar) and enter:

- Your name
- Your instrument
- Your practice goals

Everything is saved automatically.

---

## Features

- Log practice sessions with a built-in timer, focus tags, mood rating, and notes
- Track your current and longest practice streaks
- Set daily and weekly practice goals with a progress bar
- GitHub-style activity heatmap showing your full practice history
- Repertoire board to organize pieces by status (Backlog, Learning, Polishing, Performance Ready)
- Stats page with charts breaking down your time by day, week, tag, and piece

---

## Your Data

All data is saved locally in your browser using localStorage. It does not sync between devices or get sent anywhere. If you clear your browser data, your practice log will be lost — use the Export option in Settings to back it up.

---

## Stopping the App

Press `Ctrl + C` in the terminal window to stop the local server.

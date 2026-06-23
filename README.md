# FocusFlow AI – Intelligent Study Companion

A **production-ready Chrome Extension** (Manifest V3) that helps students stay focused, avoid distractions, and achieve their academic goals. Built with a premium Apple/Arc/Linear-inspired dark UI.

---

## 📦 Project Structure

```
extension-1/
├── manifest.json          # MV3 manifest
├── popup.html             # Extension popup (380×580px)
├── popup.css              # Popup styles
├── popup.js               # Popup interactions
├── dashboard.html         # Full dashboard page
├── dashboard.css          # Dashboard styles
├── dashboard.js           # Dashboard logic
├── analytics.html         # Analytics page
├── analytics.css          # Analytics styles
├── analytics.js           # Chart rendering
├── settings.html          # Settings page
├── settings.css           # Settings styles
├── settings.js            # Settings interactions
├── background.js          # MV3 Service Worker
├── content.js             # Content script (site blocking)
├── assets/
│   ├── icons/             # Extension icons (16/32/48/128px)
│   └── styles/
│       ├── variables.css  # Design tokens (colors, spacing, etc.)
│       └── base.css       # Global resets, utilities, animations
└── utils/
    ├── storage.js         # Chrome storage async wrappers
    ├── time.js            # Duration/date/streak utilities
    └── ui.js              # DOM helpers, ripple, toast, animations
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary gradient | `#7c3aed → #4f46e5 → #2563eb` |
| Background | `#0a0a0f` (dark) |
| Card surface | `rgba(255,255,255,0.04)` glassmorphism |
| Border radius | 16–22px |
| Font | Inter + Plus Jakarta Sans |
| Theme | Dark mode by default |

---

## 🚀 Loading the Extension

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer Mode** (top-right toggle)
3. Click **Load unpacked**
4. Select the `extension-1/` folder
5. The FocusFlow AI icon will appear in your toolbar

---

## 📋 Pages

### Popup (`popup.html`)
- User profile with online avatar
- Time-based greeting + streak badge
- Animated SVG circular progress ring (65% filled)
- Today's focus goal with session stats
- Glowing "Start Focus Session" CTA button
- Quick stats grid (hours, focus rate, sessions)
- Navigation to Dashboard / Analytics / Settings

### Dashboard (`dashboard.html`)
- Sidebar navigation with active states
- 4-column KPI stats cards with trend indicators
- Today's sessions list with live/completed/upcoming states
- Activity heatmap (28-day grid, 5 intensity levels)
- Active goals with animated progress bars
- Blocked sites management with toggles

### Analytics (`analytics.html`)
- KPI cards with mini sparkline charts
- Animated bar chart: this week vs last week hours
- SVG donut chart: subject time breakdown
- Hourly focus quality bar chart (24h)
- AI-generated insight cards

### Settings (`settings.html`)
- Profile editing (name, email, university)
- Pomodoro/Flow/Custom timer configuration
- Website blocker with add/remove tags
- Notification toggles
- Theme picker (Dark / Light / AMOLED)
- Accent color swatches
- Danger zone (reset/clear)

---

## 🔧 Tech Stack

- **HTML5** – Semantic markup
- **CSS3** – Custom properties, glassmorphism, animations
- **JavaScript (ES2022)** – Vanilla, no frameworks
- **Chrome Extension Manifest V3** – Service worker, content scripts
- **Chrome APIs**: `storage`, `tabs`, `alarms`, `notifications`, `scripting`

---

## ✅ Current Status

> **UI Complete – Functionality Scaffolded**
> All pages and components are built with pixel-perfect UI.
> Business logic stubs are in place and ready for implementation.

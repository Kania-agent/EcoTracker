# 🌿 EcoTracker - Carbon Footprint Dashboard

> Real-time carbon footprint monitoring with CO2 emission tracking across transport, energy, and food categories.

**Built by MiMo** | AI-Powered Development

---

## 📸 Screenshots

### Dashboard Overview
![Dashboard Full](screenshots/dashboard_full.png)

### Dashboard View
![Dashboard View](screenshots/dashboard_view.png)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    EcoTracker Architecture                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────┐    ┌──────────────┐    ┌───────────────────┐      │
│  │  User    │───▶│  Frontend    │───▶│  Dashboard Engine  │      │
│  │  Input   │    │  (HTML/CSS)  │    │  (JavaScript)      │      │
│  └──────────┘    └──────────────┘    └───────────────────┘      │
│                          │                      │               │
│                          ▼                      ▼               │
│                  ┌──────────────┐    ┌───────────────────┐      │
│                  │  UI Render   │    │  Data Processing   │      │
│                  │  Engine      │    │  & Analytics       │      │
│                  └──────────────┘    └───────────────────┘      │
│                          │                      │               │
│                          ▼                      ▼               │
│                  ┌──────────────┐    ┌───────────────────┐      │
│                  │  Component   │    │  Chart/Canvas      │      │
│                  │  Manager     │    │  Renderer          │      │
│                  └──────────────┘    └───────────────────┘      │
│                          │                      │               │
│                          └──────────┬───────────┘               │
│                                     ▼                           │
│                          ┌───────────────────┐                  │
│                          │  State Manager     │                  │
│                          │  & Event System    │                  │
│                          └───────────────────┘                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## ✨ Features

- ✅ Real-time CO2 emission monitoring
- ✅ Interactive bar charts & donut visualization
- ✅ Activity logging with individual CO2 calculations
- ✅ Eco Score rating system
- ✅ Actionable eco tips for reducing carbon footprint
- ✅ Weekly and monthly trend analysis

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Charts**: Canvas API for data visualization
- **Design**: Dark theme with responsive layout
- **Architecture**: Single-page application (SPA)

---

## 🤖 AI Agents Used

- **Agent Tools**: hermes,codex
- **Models**: deepseek-series,gpt-series

---

## 🚀 Getting Started

1. Clone the repository
2. Open `index.html` in your browser
3. No build step or dependencies required!

---

## 📄 License

MIT License - Built with ❤️ by AI Agents

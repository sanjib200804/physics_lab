<div align="center">
  <img src="./public/readme-hero.svg" alt="PHYSICA Observatory Banner" width="100%" />

  <br /><br />

  [![React](https://img.shields.io/badge/React-19-15161A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
  [![Vite](https://img.shields.io/badge/Vite-8-15161A?style=flat-square&logo=vite&logoColor=646CFF)](https://vite.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-15161A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
  [![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Components-15161A?style=flat-square)](https://ui.shadcn.com/)
  [![Magic UI](https://img.shields.io/badge/Magic_UI-Dither%20%7C%20MagicCard%20%7C%20Shimmer-8055ED?style=flat-square)](https://magicui.design/)
  [![React Bits](https://img.shields.io/badge/React_Bits-TextType-3569FF?style=flat-square)](https://reactbits.dev/)
</div>

---

## Overview

**PHYSICA Observatory** is a mobile-first, interactive physics laboratory web application designed for students working directly at the lab bench on phones as well as desktops. Each experiment combines its exact laboratory procedure, circuit diagrams, interactive **Virtual Lab Workbench**, live **Observation Tables**, and real-time **SVG Graphs & Calculations**.

---

## Interactive Experiments

### 1. Experiment No. 10 — Determination of Planck's Constant Using LEDs
Route: `/experiments/planck-constant-led`

- **Virtual Lab Workbench**:
  - Select LED color: **Red (650 nm)**, **Yellow (585 nm)**, **Green (532 nm)**, or **Blue (465 nm)**.
  - Toggle the circuit **Switch** (`ON` / `OFF`) and adjust the **0–30 V Variable DC Power Supply** with fine `0.1 V` step controls.
  - Real-time glowing LED indicator and digital **Voltmeter (`V`)** + **Milliammeter (`mA`)** readouts.
  - **Record V-I (Table a)** and **Set as V₀ (Table b)** buttons feed directly into the tables.
- **Live Graphs & Calculations**:
  - **Graph-1**: Plots forward-bias V-I curves for Red, Yellow, Green, and Blue LEDs.
  - **Graph-2**: Plots $V_0$ vs $1/\lambda$ with a best-fit straight line (`Slope = hc/e = ΔV₀ / Δ(1/λ)`).
  - **Final Result & Error**: Computes experimental $h = (e / c) \times \text{slope}$ and `Experimental Error (%)`.

### 2. Experiment No. 17 — Study of V-I Characteristics of a P-N Junction Diode
Route: `/experiments/pn-junction-diode`

- **Virtual Lab Workbench**:
  - Switch between **Forward Bias (Fig. 1)** (`0–3 V`, `0.1 V` steps) and **Reverse Bias (Fig. 2)** (`0–30 V`, `0.5 V` steps).
  - Select diode type: **Ge (0.3 V)** or **Si (0.7 V)**.
  - Live **Voltmeter (`V_F` / `V_R`)**, **Milliammeter (`mA`)**, and **Microammeter (`µA`)** readouts.
- **Live 4-Quadrant Graph (Fig. 3)**:
  - Plots **Forward bias** in the **1st Quadrant** and **Reverse bias** in the **3rd Quadrant** directly from recorded readings.

---

## Key Features

- **Phone-First Lab UX**: Numeric decimal keypads (`inputMode="decimal"`), touch-friendly step buttons, responsive SVG diagrams, and stacked mobile observation cards with zero horizontal scroll.
- **Modern SaaS UI**: Built with `shadcn/ui` (`Card`, `Badge`, `Button`, `Input`, `Textarea`, `Tabs`), `Magic UI` (`Dither`, `MagicCard`, `ShimmerButton`), and `React Bits` (`TextType`).
- **Quick Reference & Bookmarks**: Searchable **Resources** formulas/constants with one-click copy and persistent **Saved** experiment bookmarks.
- **Light & Dark Themes**: Pure white (`#FFFFFF`) light mode and deep slate (`#0D111A`) dark mode.

---

## Project Structure

```text
src/
├── App.jsx
├── index.css
├── data/
│   └── experimentsData.js
├── components/
│   ├── TextType.jsx
│   ├── Galaxy.jsx
│   ├── hero/
│   │   ├── HeroSection.jsx
│   │   └── PendulumOrbitalCanvas.jsx
│   ├── experiments/
│   │   ├── shared/
│   │   │   ├── LabMeter.jsx
│   │   │   ├── SupplyControl.jsx
│   │   │   └── virtualLabPhysics.js
│   │   ├── planck-led/
│   │   │   └── PlanckLEDExperimentPage.jsx
│   │   └── pn-junction/
│   │       └── PNJunctionExperimentPage.jsx
│   ├── navigation/
│   │   ├── Navbar.jsx
│   │   ├── MobileBottomNav.jsx
│   │   ├── Footer.jsx
│   │   └── SearchModal.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── LibraryPage.jsx
│   │   ├── TopicsPage.jsx
│   │   ├── TopicDetailPage.jsx
│   │   ├── ResourcesPage.jsx
│   │   ├── SavedPage.jsx
│   │   └── ContactPage.jsx
│   └── ui/
│       ├── badge.jsx
│       ├── button.jsx
│       ├── card.jsx
│       ├── dither.jsx
│       ├── input.jsx
│       ├── magic-card.jsx
│       ├── shimmer-button.jsx
│       ├── tabs.jsx
│       └── textarea.jsx
└── lib/
    └── utils.js
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint
```

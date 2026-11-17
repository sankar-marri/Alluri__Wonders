# 🌿 ALLURI WONDERS (అల్లూరి వండర్స్)
### Eastern Ghats Tourism & Regional Local Commerce Platform
**Alluri Sitarama Raju District • Andhra Pradesh, India**

---

## 🌟 1. Project Vision & Mission

**ALLURI WONDERS** is a comprehensive, production-ready digital platform dedicated to promoting the natural beauty, indigenous heritage, eco-tourism, tribal farmers, and local cottage industries of **Alluri Sitarama Raju (ASR) District, Andhra Pradesh**.

Named in honor of celebrated revolutionary freedom fighter **Alluri Sitarama Raju**, the platform bridges travelers, tribal cooperatives, and consumers:
* 🏞️ **Promotes Regional Tourism**: Curated guides for Araku Valley, Borra Caves, Lambasingi (Kashmir of AP), Katiki Falls, Vanjangi Cloud Hills, Chaparai Cascades, Paderu, Tyda, and Maredumilli.
* ⛅ **Live Meteorological Telemetry**: Real-time temperature, mountain mist gauges, rainfall, humidity, and 5-day forecasts via Open-Meteo satellite feeds and regional station benchmarks.
* 🗺️ **Interactive GIS Map**: OpenStreetMap & Leaflet integration with altitude data, category filters, and direct routing.
* 🛍️ **Fair-Trade Tribal Marketplace**: Direct-to-consumer e-commerce for GI-Tagged Araku Arabica Coffee, high-curcumin Paderu Turmeric, raw wild forest rock-bee honey, and tribal bamboo handicrafts with 0% middlemen commission.
* 📈 **Weekly Market Price Intelligence**: APMC & Girijan Co-operative Corporation (GCC) benchmark pricing for agricultural produce.
* 🤝 **Local Employment & Community Hub**: Onboarding modules for tribal farmers, certified tour guides, rural delivery fleets, and handloom artisans.
* 🛒 **Complete Shopping Cart & Checkout**: Slide-out cart drawer, 1% Tribal Farmer Welfare Fund calculation, free shipping progress bar, and multi-step delivery checkout with live order tracking.

---

## 🎨 2. Visual Design & Theme System

Inspired by the lush canopies and golden sunlight of the Eastern Ghats:
* **Background**: Dark forest green base (`#050e08`, `#08170e`, `#0c2014`) with atmospheric radial emerald glow.
* **Accents**: 
  - Glowing Emerald (`#10b981`, `#34d399`) representing dense virgin forest canopies.
  - Solar Harvest Gold (`#f59e0b`, `#fde047`, `#d97706`) representing rich turmeric, golden coffee parchment, and tribal pride.
* **UI Style**: Modern glassmorphism (`backdrop-filter: blur(16px)`), rounded dashboard cards, animated badges, and responsive layouts.
* **Typography**: Clean, premium fonts (`Plus Jakarta Sans` for body legibility and `Outfit` for display headings).

---

## 📂 3. Project Directory Structure

```
Alluri__Wonders/
├── index.html                  # Main responsive dashboard & single-page application
├── README.md                   # Full platform documentation & setup guide
├── css/
│   ├── main.css                # Base variables, colors, glassmorphic system, typography
│   ├── navbar-footer.css       # Sticky navigation, ticker announcement, universal search, footer
│   ├── components.css          # Hero section, live weather widget, destination cards, map wrapper
│   ├── marketplace.css         # Weekly market trends, product cards, cart drawer
│   ├── modals.css              # Destination details, auth, checkout, onboarding modals
│   └── responsive.css          # Breakpoints for mobile, tablet, laptop, and ultra-wide
├── js/
│   ├── config.js               # Application configuration, thresholds, toast utilities
│   ├── data.js                 # Researched dataset: destinations, products, weather, market trends
│   ├── weather.js              # Live Open-Meteo API integration with station fallback
│   ├── map.js                  # Leaflet.js + OpenStreetMap interactive GIS engine
│   ├── tourism.js              # Destination cards, category filter, favorites persistence
│   ├── marketplace.js          # Marketplace e-commerce engine, category tabs, search & sorting
│   ├── cart.js                 # Cart state, localStorage persistence, 1% tribal fund calculation
│   ├── checkout.js             # Checkout flow, order validation, invoice generation, live tracker
│   ├── auth.js                 # Authentication, role-based profiles (Tourist, Farmer, Guide, Admin)
│   ├── seller-employment.js    # Rural onboarding application, guide booking workflow
│   └── app.js                  # Main application orchestrator & universal search
├── assets/
│   ├── images/
│   │   └── logo.svg            # Custom ALLURI WONDERS brand emblem (Ghats & Gold Leaf)
│   └── icons/                  # Crisp inline vector assets
└── server/                     # Production Node.js & Express Backend
    ├── package.json            # Node dependencies
    ├── server.js               # Express REST API & static file server
    ├── db.js                   # PostgreSQL connection pool with resilient local fallback
    ├── schema.sql              # Production PostgreSQL DDL (users, products, orders, applications)
    ├── seed.sql                # Initial database seed dataset
    └── .env.example            # Environment variables template
```

---

## 🚀 4. How to Run in Visual Studio Code

You can run **ALLURI WONDERS** instantly in VS Code using any of the following methods:

### Method A: One-Click with VS Code Live Server (Recommended)
1. Open **Visual Studio Code**.
2. Go to **File** → **Open Folder...** and select `Alluri__Wonders`.
3. In the Extensions tab (`Ctrl+Shift+X`), install **Live Server** (by *Ritwick Dey*).
4. Right-click on [index.html](file:///c:/Users/ytcpe/OneDrive/Desktop/Alluri__Wonders/index.html) and click **"Open with Live Server"**.
5. Your browser will immediately open `http://127.0.0.1:5500/index.html`.

### Method B: Direct Browser Launch (Zero Installation Required)
* Simply double-click [index.html](file:///c:/Users/ytcpe/OneDrive/Desktop/Alluri__Wonders/index.html) or right-click and open with **Google Chrome**, **Microsoft Edge**, or **Mozilla Firefox**.
* All modules, maps, weather, marketplace, cart, and authentication will function 100% interactively right out of the box using client-side storage.

### Method C: Running the Node.js / Express Backend (Optional)
When Node.js is installed on your system:
```bash
# 1. Navigate to the server folder
cd server

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env

# 4. Start the Express server
npm start
```
* Open `http://localhost:5000` in your browser.

### Method D: Configuring PostgreSQL (Optional)
To connect a local or cloud PostgreSQL database:
```bash
# Create database
psql -U postgres -c "CREATE DATABASE alluri_wonders;"

# Run schema and seed scripts
psql -U postgres -d alluri_wonders -f server/schema.sql
psql -U postgres -d alluri_wonders -f server/seed.sql
```

---

## 🧭 5. Interactive Features & Modules Guide

| Feature Module | Key Capabilities |
| :--- | :--- |
| **Live Weather** | Real-time Open-Meteo telemetry for Araku, Lambasingi, Paderu, and Rampachodavaram with temperature, humidity, wind, pressure, rainfall, and 5-day forecast. |
| **Interactive Map** | Leaflet + OpenStreetMap GIS map with custom emerald/gold pins, popups, and category filters (Waterfalls, Caves, Valleys, Heritage). |
| **Curated Tourism** | High-res destination cards with altitude, distance from Vizag, ratings, favorite bookmarking, and modal with how-to-reach guides. |
| **Marketplace** | E-commerce catalogue with categories: Araku Coffee, Spices & Turmeric, Forest Honey, Seeds & Grains, Fresh Hill Produce, Tribal Crafts. |
| **Market Trends** | Transparent APMC / GCC price benchmarks with percentage changes (▲/▼), trend indicators, and demand notices. |
| **Shopping Cart** | Slide-out cart drawer, real-time quantity modifiers, 1% Tribal Welfare Fund contribution, free delivery progress meter, and checkout flow. |
| **Order Tracking** | Visual 4-step progress tracker: *Confirmed → Packed by Farmer → Paderu Dispatch → Delivered*. |
| **Community Onboarding**| Digital forms to register as a Farmer, Certified Tour Guide, Delivery Partner, or Tribal Artisan. |
| **User Profiles** | Multi-role authentication (Tourist, Farmer, Guide, Admin) with instant 1-click demo logins. |
| **Universal Search** | Live keyboard-accessible search (`Ctrl+K`) matching places and products across the entire platform. |

---

## 🏛️ 6. Regional Context & Verification

All information in this platform has been verified against official administrative boundaries and geographical benchmarks for **Alluri Sitarama Raju District**, created under the AP district re-organization:
* **Headquarters**: Paderu (Modakondamma Ammavari temple center).
* **GI Tagged Produce**: Araku Valley Arabica Coffee (GI Application No. 597).
* **Forest Cover**: Over 68% natural forest cover across the Eastern Ghats.
* **Specialty Products**: High-curcumin Paderu Turmeric (Curcumin > 5%), Girijan Cooperative Corporation (GCC) wild rock-bee honey, Dumbriguda Rajmash, and Chintapalli millets.

---

*Crafted with pride for the indigenous culture and farmers of Alluri Sitarama Raju District, Andhra Pradesh.*

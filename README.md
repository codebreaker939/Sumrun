# Sumrun Infratech Private Limited — MERN Dynamic Website

Corporate multi-page MERN (MongoDB, Express, React, Node.js) web application for **Sumrun Infratech Private Limited** (Varanasi, Uttar Pradesh).

## Pages
- `/` — Home (Hero, Key Metrics, Company Overview, Core Services, Active Projects, Key Strengths, Workforce Breakdown, Group Backing)
- `/about` — About Us (Company Profile, Vision & Mission, Leadership — Rajat Singh, Parent Group — Isha Power Projects Pvt. Ltd., Workforce & Strengths)
- `/services` — Core Services (5 civil & railway infrastructure verticals with detailed scope)
- `/projects` & `/projects/:slug` — Filterable Ongoing/Completed Projects (Kolhapur Site Works, Mukerian Site Works) + Site Gallery with Lightbox
- `/clientele` — Clientele, Parent Group Umbrella, and Regional/Sector Engagements
- `/contact` — Corporate Office Details & Live MongoDB Inquiry Form
- `/admin` — JWT-Protected Admin CMS to manage Projects, Clientele, Services, Company Profile, and Incoming Inquiries

## Getting Started

1. Ensure MongoDB (`mongod`) is running locally on `127.0.0.1:27017` (or set `MONGO_URI` in `server/.env`).
2. Install dependencies:
   ```bash
   npm run install:all
   ```
3. Seed initial Sumrun Infratech data (also runs automatically on first server start):
   ```bash
   npm run seed
   ```
4. Start both API (`:5001`) and React Vite frontend (`:5173`):
   ```bash
   npm run dev
   ```

## Default Admin CMS Credentials
- **URL:** `http://localhost:5173/admin`
- **Email:** `admin@sumruninfra.com`
- **Password:** `Sumrun@2026`


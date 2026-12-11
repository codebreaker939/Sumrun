# Sumrun Infratech Private Limited — MERN Dynamic Website

Corporate multi-page MERN (MongoDB, Express, React, Node.js) web application for **Sumrun Infratech Private Limited** (Varanasi, Uttar Pradesh).

## Pages
- `/` — Home (Silent HD Hero Video, Key Metrics, Company Overview, Core Services, Active Projects, Key Strengths, Workforce Breakdown, Group Backing)
- `/about` — About Us (Company Profile, Vision & Mission, Leadership — Rajat Singh, Parent Group — Isha Power Projects Pvt. Ltd., Workforce & Strengths)
- `/services` — Core Services (5 civil & railway infrastructure verticals with detailed scope)
- `/projects` & `/projects/:slug` — Filterable Ongoing/Completed Projects (Kolhapur Site Works, Mukerian Site Works) + Site Gallery with Lightbox
- `/clientele` — Clientele, Parent Group Umbrella, and Regional/Sector Engagements
- `/contact` — Corporate Office Details & Live MongoDB Inquiry Form
- `/admin` — JWT-Protected Admin CMS to manage Projects, Clientele, Services, Company Profile, and Incoming Inquiries

## Local Development

1. Ensure MongoDB (`mongod`) is running locally on `127.0.0.1:27017` (or set `MONGO_URI` in `server/.env`).
2. Install dependencies:
   ```bash
   npm run install:all
   ```
3. Start both API (`:5001`) and React Vite frontend (`:5173`):
   ```bash
   npm run dev
   ```

## Deploy to Vercel (Single Project — Frontend + Serverless API)

This repository includes `vercel.json` and `api/index.js` so both the React frontend and Express/MongoDB API deploy together in one Vercel project.

1. Import `https://github.com/codebreaker939/Sumrun.git` in Vercel (keep Root Directory as `.` — `vercel.json` configures install, build, output, and `/api/*` + SPA rewrites automatically).
2. Add these **Environment Variables** in Vercel → Project Settings → Environment Variables:
   - `MONGO_URI` — MongoDB Atlas connection string (make sure Network Access allows `0.0.0.0/0` for Vercel serverless IPs)
   - `JWT_SECRET` — strong random 64-character secret
   - `ADMIN_EMAIL` — your production admin email (e.g. `admin@sumruninfra.com`)
   - `ADMIN_PASSWORD` — your strong production admin password
   - `CLIENT_ORIGIN` — your live Vercel/custom domain (e.g. `https://your-site.vercel.app`)
3. Click **Deploy**. On the first API request, the server connects to MongoDB Atlas and automatically seeds the initial Sumrun Infratech data and admin user.

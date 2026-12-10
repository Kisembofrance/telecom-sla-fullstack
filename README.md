# 📡 Telecom NOC Incident & SLA Tracking Portal

A full-stack web application built to log, track, and audit regional telecommunications network outages (Fiber & Microwave links) using a normalized 3NF relational database and RESTful API.

## 🏗️ Architecture & Tech Stack
- **Database:** 3NF Relational Schema (
etwork_sites, incident_tickets, engineers) with Foreign Keys, CHECK constraints, and composite indexing (database/01_schema_init.sql).
- **Backend:** Node.js & Express REST API (ackend/src/) with parameterized SQL queries to prevent SQL injection.
- **Frontend:** Responsive HTML5, CSS3 Grid, and modern sync/await Fetch API (rontend/).

## 🚀 Local Setup
1. **Start Backend API:**
   `ash
   cd backend
   npm install
   node src/server.js
   `
2. **Open Frontend:** Serve rontend/index.html via VS Code Live Server (http://127.0.0).

# 📡 Telecom NOC Incident & SLA Tracking Portal

A full-stack web application built to log, track, and audit regional telecommunications network outages (Fiber & Microwave links) using a normalized 3NF relational database and RESTful API.

## 🏗️ Architecture & Tech Stack
- **Database:** 3NF Relational Schema (`network_sites`, `incident_tickets`, `engineers`) with Foreign Keys, `CHECK` constraints, and composite indexing (`database/01_schema_init.sql`).
- **Backend:** Node.js & Express REST API (`backend/src/`) with parameterized SQL queries to prevent SQL injection.
- **Frontend:** Responsive HTML5, CSS3 Grid, and modern `async/await` Fetch API (`frontend/`).

## 🚀 Local Setup
1. **Start Backend API:**
   ```bash
   cd backend
   npm install
   node src/server.js
   ```
2. **Open Frontend:** Serve `frontend/index.html` via VS Code Live Server (`http://127.0.0`).

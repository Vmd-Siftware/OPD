# Hospital OPD Management Website V57 – MySQL Database Version

V56 is based on the V52 Hospital OPD website and adds a real **MySQL database backend**. The existing OPD features remain in the browser UI: UHID/FY, appointment counters, old-patient lookup, departments/doctors, reports, delete/restore, prescription image and print/logo support.

## What changed in V56
- Patient OPD data is synchronized to MySQL through a Node.js/Express API.
- Deleted records, departments, settings and prescription images are also stored in MySQL.
- Browser localStorage is kept as a temporary cache/fallback.
- On startup, the website loads the central database state.
- `/api/health` checks database connectivity.

## Database setup (Windows + XAMPP)
1. Install Node.js and XAMPP/MySQL.
2. Start MySQL from XAMPP.
3. Open phpMyAdmin and import `schema.sql`.
4. Copy `.env.example` to `.env` and set MySQL username/password if required.
5. Open Command Prompt in this folder and run:
   ```
   npm install
   npm start
   ```
6. Open `http://localhost:3000` in the browser.

## Important
GitHub Pages can host the HTML/CSS/JS files, but it cannot run `server.js` or provide MySQL itself. For a shared online hospital system, deploy this Node.js backend on a server/VPS/cloud service and use a managed MySQL database. Do not put MySQL passwords in frontend JavaScript.

## Logo
Keep the optional logo at `assets/logo.png` if you want it printed. The current V52/V56 logo is positioned on the left side according to the latest requested layout.

## Data model note
For this first database version, the existing application state is stored as JSON in MySQL's `app_state` table. This makes migration from V52 simple. A later production version can normalize this into separate Patients, OPD_Registrations, Doctors, Departments, Users, Payments and Prescriptions tables.


## V56 Bulk Delete
- Settings -> Delete All Entries: Admin password + confirmation; moves all active entries to Deleted Records for restore.
- Settings -> Clear All Deleted Records Permanently: Admin password + confirmation; permanently clears deleted records.


## V56 Database Settings
Settings → Database Settings (MySQL) allows you to enter Host, Port, User, Password and Database Name, test the connection, and apply a working MySQL connection without restarting the server. For persistence across server restarts, keep the connection values in `.env` and restart Node.js.


V57 FIXES:
- Fixed Reports form crash: reportRows is now defined.
- Reports now render headers, rows, and a No record found message correctly.
- file:// mode no longer attempts MySQL API calls; browser cache reports can still open without CORS errors.
- MySQL remains available when the app is served through the Node.js server.


## V58 Print Size Presets
OPD Registration print preview now has exact presets: A4, A5, A6 and Thermal 80mm. A5 uses `@page size: A5`, A6 uses `@page size: A6`, and thermal uses `@page size: 80mm auto`.

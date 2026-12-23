# ♻️ Smart Waste Management System

A full-stack MERN web application that enables citizens to report garbage issues in their neighborhood and allows municipal administrators to track, filter, and manage waste collection requests from a centralized dashboard.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Render-19764e?style=for-the-badge)](https://smart-waste-management-1-di3p.onrender.com)

[![Backend API](https://img.shields.io/badge/Backend%20API-Render-285da8?style=for-the-badge)](https://smart-waste-api-kency.onrender.com)

[![GitHub Repo](https://img.shields.io/badge/Source%20Code-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/kenciajeraldin0203-glitch/smart-waste-management)

---

## 🌐 Live Links

| Service | URL |
|---|---|
| Live Frontend Demo | https://smart-waste-management-1-di3p.onrender.com |
| Backend API Base | https://smart-waste-api-kency.onrender.com |
| API Health Check | https://smart-waste-api-kency.onrender.com/ |
| GitHub Repository | https://github.com/kenciajeraldin0203-glitch/smart-waste-management |

> Note: Both services are hosted on Render's free tier. If the backend has been idle, the first request may take around 30–50 seconds to wake up.

---

## 📋 Overview

Improper waste disposal and delayed garbage collection are common civic challenges. The Smart Waste Management System bridges the gap between residents and local waste-collection authorities by replacing manual complaints with a fast, transparent, role-based web portal.

Users can submit garbage reports with area, nearby landmark, waste category, and description, then monitor collection status. Administrators log into a protected dashboard to review community submissions, filter reports by status, and update collection progress.

### 🎯 Objectives

- Provide an accessible, mobile-responsive platform for reporting uncollected garbage.
- Categorize waste issues (Household, Plastic, Construction, Other) for organized cleanup planning.
- Enable transparent status tracking (Reported → In Progress → Collected).
- Protect user data and administrative operations using JWT authentication and role-based access control.
- Demonstrate separation between a React SPA frontend, RESTful Express API, and MongoDB Atlas cloud database.

---

## ✨ Features & Modules

### 👤 User Module

- **User Registration:** Create an account with full name, validated email, and password.
- **Secure Login:** JWT-based authentication.
- **Waste Report Submission:** Submit garbage issues including area, nearby landmark, waste type, and description.
- **My Reports & Tracking:** View personally submitted reports and their collection status.
- **Edit & Delete Reports:** Users can edit or delete their own reports while status is Reported.
- **Protected Routing:** Authenticated users are prevented from accessing admin-only views.

### 🛡️ Admin Module

- **Role-Based Admin Login:** Admins sign in through the standard login page and access the Admin Dashboard.
- **Dashboard Analytics:** Summary cards displaying Reported, In Progress, Collected, and Total reports.
- **View All Submitted Reports:** Inspect community waste reports and their details.
- **Status Filtering:** Filter reports by All, Reported, In Progress, or Collected.
- **Report Status Management:** Update report status using the admin dashboard.
- **Report Moderation:** Admins can delete reports if required.

---

## 🛠️ Technologies Used

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, React Router DOM 6, CSS |
| Backend | Node.js, Express.js, CORS, dotenv |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Dev Tooling | concurrently, nodemon |
| Deployment | Render |

---

## 🏗️ System Architecture

```text
+-----------------------------------+
|       Browser / Client Device    |
|   React + Vite + React Router    |
|   Frontend hosted on Render      |
+-----------------+-----------------+
                  |
                  | HTTPS / REST API
                  | JSON + JWT
                  v
+-----------------------------------+
|        Express.js REST API        |
|       Node.js + Middleware        |
|       Backend hosted on Render    |
+-----------------+-----------------+
                  |
                  | Mongoose ODM
                  v
+-----------------------------------+
|           MongoDB Atlas           |
|      Users and Waste Reports      |
+-----------------------------------+
```

### 🔄 Project Workflow

1. **Register / Login:** A citizen creates an account or logs in.
2. **Submit Report:** The user submits a waste report with location and description.
3. **Track Reports:** Users view their reports and collection status.
4. **Admin Management:** Admin reviews reports and updates collection progress.
5. **Status Visibility:** Users can see the updated status of their reports.

---

## 🔌 API Overview

Production API Base URL:

https://smart-waste-api-kency.onrender.com/api

Local API Base URL:

http://localhost:5000/api

Protected endpoints require the Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | Public | API health check |
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login and return JWT |
| GET | `/api/reports` | User / Admin | Fetch reports |
| POST | `/api/reports` | User | Create a waste report |
| PUT | `/api/reports/:id` | Owner | Edit own report |
| PATCH | `/api/reports/:id/status` | Admin | Update report status |
| DELETE | `/api/reports/:id` | Owner / Admin | Delete report |

---

## 📁 Project Folder Structure

```text
smart-waste-management/
├── package.json
├── package-lock.json
├── README.md
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── src/
│       ├── api.js
│       ├── App.jsx
│       ├── AuthContext.jsx
│       ├── main.jsx
│       ├── style.css
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   └── ReportsTable.jsx
│       └── pages/
│           ├── AdminDashboard.jsx
│           ├── Login.jsx
│           ├── MyReports.jsx
│           ├── Register.jsx
│           └── ReportGarbage.jsx
└── server/
    ├── package.json
    ├── server.js
    ├── config/
    │   └── db.js
    ├── middleware/
    │   └── authMiddleware.js
    ├── models/
    │   ├── User.js
    │   └── WasteReport.js
    └── routes/
        ├── authRoutes.js
        └── reportRoutes.js
```

---

## 💻 Installation & Local Development Setup

### Prerequisites

- Node.js 18 or higher
- npm
- MongoDB Atlas account or local MongoDB

### 1. Clone Repository

```bash
git clone https://github.com/kenciajeraldin0203-glitch/smart-waste-management.git

cd smart-waste-management
```

### 2. Install Dependencies

```bash
npm run install:all
npm install
```

### 3. Configure Environment Variables

Backend (`server/.env`):

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret_key
CLIENT_URL=http://localhost:5173
```

Frontend (`client/.env`):

```env
VITE_API_URL=http://localhost:5000/api
```

> Never commit .env files, database credentials, or JWT secrets to GitHub.

### 4. Run Locally

Run both frontend and backend from the root:

```bash
npm run dev
```

Open:

http://localhost:5173

Backend API:

http://localhost:5000

### 5. Create an Admin Account

1. Register a normal user account through the app.
2. Open MongoDB Atlas → Browse Collections → users.
3. Locate the user document.
4. Change the role field from "user" to "admin".
5. Log out and log back in.

---

## 🚀 Deployment (Render)

This project is deployed as two services on Render.

### Backend — Render Web Service

- Live API: https://smart-waste-api-kency.onrender.com
- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment Variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`

### Frontend — Render Static Site

- Live Demo: https://smart-waste-management-1-di3p.onrender.com
- Root Directory: `client`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Environment Variable: `VITE_API_URL=https://smart-waste-api-kency.onrender.com/api`

### React Router Rewrite Configuration

| Source | Destination | Action |
|---|---|---|
| `/*` | `/index.html` | Rewrite |

---

## 🔐 Security Highlights

- Passwords hashed with bcryptjs.
- JWT-based authentication for protected API routes.
- Role-based authorization for admin operations.
- CORS origin allowlist configured through environment variables.
- Server-side input validation and Mongoose schema constraints.
- Environment variables used to manage secrets.

---

## 🔮 Future Enhancements

- Photo upload support for garbage reports.
- Interactive map view with GPS location.
- Email or SMS notifications when report status changes.
- Waste collection staff and truck route tracking.
- Exportable analytics reports (CSV / PDF).
- Dark mode and multi-language support.

---

## 👩‍💻 Author

Developed by **Kencia Jeraldin**

- GitHub: https://github.com/kenciajeraldin0203-glitch
- Project Repository: https://github.com/kenciajeraldin0203-glitch/smart-waste-management

---

## 📄 License

This project is intended for educational, portfolio, and community civic-tech demonstration purposes.

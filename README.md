# Smart Waste Management System (MERN)

A MERN application where residents submit waste collection reports and administrators manage all reports.

## Features
- User registration and login with bcrypt password hashing and JWT authentication.
- Users can create reports, view only their own reports, and edit/delete reports only while status is `Reported`.
- Admins can view all reports, filter by status, update status, delete reports, and see status counts.
- React Router protected pages and role-based navigation.
- Fetch API integration.

## Technologies
React, Vite, React Router, Node.js, Express, MongoDB, Mongoose, bcryptjs, jsonwebtoken.

## Requirements
Node.js 18+ and a MongoDB connection (local MongoDB or MongoDB Atlas).

## Setup

### 1. Server
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and fill in your own values:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart_waste_management
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
Start the API:
```bash
npm run dev
```

### 2. Create an admin account
Register a normal account using the app first. Then, in MongoDB, change that user's `role` field from `user` to `admin` in the `users` collection. Do not expose a public admin-registration option.

### 3. Client
Open another terminal:
```bash
cd client
npm install
```
Copy `.env.example` to `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start React:
```bash
npm run dev
```
Open http://localhost:5173.

## API endpoints
All report endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register user |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/reports` | User/Admin | User gets own reports; admin gets all |
| POST | `/api/reports` | User | Create report |
| PUT | `/api/reports/:id` | Owner | Edit own report while Reported |
| PATCH | `/api/reports/:id/status` | Admin | Update status |
| DELETE | `/api/reports/:id` | Owner/Admin | Owner may delete only while Reported; admin may delete any |

## Environment variables
- Server: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`
- Client: `VITE_API_URL`

Never commit `.env`, credentials, or `node_modules`.

## AI-assisted development record
Example prompts to document after using an AI assistant:
1. "Create a Mongoose User schema with email validation and hashed-password authentication." Check: reviewed validation and confirmed passwords are never returned in API responses.
2. "Implement role-protected Express routes for waste reports." Check: tested user/admin permissions and rejected unauthorized requests in Postman.
3. "Build React pages for submitting and tracking waste reports." Check: manually tested form validation, loading, errors, and role-based page access.

## Test logins
Create your own user and admin accounts locally. Promote one account to `admin` in MongoDB as described above. Do not publish real passwords in this README.

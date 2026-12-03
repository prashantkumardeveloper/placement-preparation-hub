# Placement Preparation Hub

A full-stack MERN (MongoDB, Express, React, Node.js) web platform built to help students systematically prepare for campus placements and technical interviews across **Data Structures & Algorithms (DSA)**, **Aptitude**, **CS Fundamentals**, **Company-Wise Questions**, **HR Interviews**, and **Placement Resources**, complete with **Bookmarks**, **Progress Tracking**, **Student Profiles**, and an **Admin Management Console**.

---

## Table of Contents

1. [Project Features](#project-features)
2. [Technology Stack](#technology-stack)
3. [Folder Structure](#folder-structure)
4. [Backend Setup Instructions](#backend-setup-instructions)
5. [Frontend Setup Instructions](#frontend-setup-instructions)
6. [MongoDB Atlas Configuration](#mongodb-atlas-configuration)
7. [Environment Variables](#environment-variables)
8. [API Endpoints](#api-endpoints)
9. [Authentication & Authorization](#authentication--authorization)
10. [Admin Setup Instructions](#admin-setup-instructions)
11. [Local Development Commands](#local-development-commands)
12. [Testing Instructions](#testing-instructions)
13. [Deployment Guide (Vercel)](#deployment-guide-vercel)

---

## Project Features

### Student Features
- **Authentication**: Student registration, login, logout, and persistent JWT sessions.
- **Student Dashboard**: Live question counts across modules, overall completion progress bar, solved count, and bookmark count.
- **DSA Preparation (10 Topics)**: Arrays, Strings, Hashing, Binary Search, Linked List, Stack, Queue, Tree, Graph, and Dynamic Programming.
- **Aptitude Preparation (3 Tracks)**: Quantitative Aptitude, Logical Reasoning, and Verbal Ability.
- **CS Fundamentals (5 Subjects)**: DBMS, Operating Systems, Computer Networks, OOPs, and SQL.
- **Company-Wise Preparation & Resources**: Curated questions for TCS, Infosys, Wipro, Accenture, Amazon, Microsoft, and Google, plus Placement Resources.
- **HR & Behavioral Interview Prep**: Common HR questions with expandable STAR-method model answers.
- **Interactive Question Explorer**: Real-time search, difficulty filters (`Easy`, `Medium`, `Hard`), mark-as-solved progress tracking, and persistent bookmarks.
- **Student Profile Management**: Update college, branch, graduation year, target role, bio, and skills; view difficulty/category progress breakdown; change password securely.
- **Responsive UI**: Mobile, tablet, and desktop layouts with responsive navigation drawers.

### Admin Features
- **Protected Admin Control Center (`/admin`)**: Role-guarded overview displaying total questions, registered students, admin accounts, category breakdown, and recent registrations.
- **Add Questions (`/admin/add-question`)**: Publish new questions with category/topic suggestions, difficulty, company, platform, link, description, and optional model answer.
- **Manage Questions (`/admin/questions`)**: Search, filter, edit inline, or delete questions from MongoDB.
- **Manage Students (`/admin/students`)**: Search users, inspect solved progress counts, toggle `student` / `admin` roles, or remove accounts (with self-protection guards).

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 8, React Router DOM 7, Tailwind CSS v4 (`@tailwindcss/vite`), Axios |
| **Backend** | Node.js, Express 5, Mongoose 9, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv` |
| **Database** | MongoDB / MongoDB Atlas |
| **Deployment Target** | Vercel (Static SPA for Frontend + Vercel Serverless Functions for Backend) |

---

## Folder Structure

```text
placement-preparation-hub-main/
├── .gitignore
├── LICENSE
├── README.md
├── package.json
├── backend/
│   ├── .env.example
│   ├── api/
│   │   └── index.js                # Vercel serverless entrypoint
│   ├── config/
│   │   └── db.js                   # Cached MongoDB/Mongoose connection
│   ├── controllers/
│   │   ├── adminController.js      # Admin stats, user listing, role/delete
│   │   ├── authController.js       # Register, login, profile, password
│   │   ├── questionController.js   # Questions CRUD, filters, stats
│   │   └── userController.js       # Bookmarks and solved progress tracking
│   ├── data/
│   │   └── questions.js            # 80 curated seed questions across all modules
│   ├── middleware/
│   │   └── authMiddleware.js       # JWT protect & adminOnly guards
│   ├── models/
│   │   ├── Question.js
│   │   └── User.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── questionRoutes.js
│   │   └── userRoutes.js
│   ├── package.json
│   ├── package-lock.json
│   ├── seeder.js                   # Database seed script
│   ├── server.js                   # Express app & conditional local server
│   └── vercel.json                 # Backend Vercel rewrites
└── frontend/
    ├── .env.example
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vercel.json                 # Frontend SPA rewrite config
    ├── vite.config.js
    ├── public/
    └── src/
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        ├── components/
        │   ├── AdminNavbar.jsx
        │   ├── DashboardCard.jsx
        │   ├── Footer.jsx
        │   ├── Hero.jsx
        │   ├── Navbar.jsx
        │   ├── QuestionCard.jsx
        │   ├── QuestionExplorer.jsx
        │   ├── QuestionForm.jsx
        │   └── TopicCard.jsx
        ├── context/
        │   └── AuthContext.jsx
        ├── data/
        │   ├── aptitude.js
        │   ├── company.js
        │   ├── csFundamentals.js
        │   ├── dsa.js
        │   └── hr.js
        ├── pages/
        │   ├── About.jsx
        │   ├── AddQuestion.jsx
        │   ├── AdminDashboard.jsx
        │   ├── Aptitude.jsx
        │   ├── Bookmarks.jsx
        │   ├── CSFundamentals.jsx
        │   ├── Companies.jsx
        │   ├── DSA.jsx
        │   ├── Dashboard.jsx
        │   ├── HR.jsx
        │   ├── HRAnswer.jsx
        │   ├── Home.jsx
        │   ├── Login.jsx
        │   ├── ManageQuestions.jsx
        │   ├── ManageStudents.jsx
        │   ├── NotFound.jsx
        │   ├── Profile.jsx
        │   ├── Signup.jsx
        │   └── TopicPage.jsx
        ├── routes/
        │   ├── AdminRoute.jsx
        │   ├── AppRoutes.jsx
        │   └── ProtectedRoute.jsx
        └── services/
            ├── adminService.js
            ├── api.js
            ├── authService.js
            ├── questionService.js
            └── userService.js
```

---

## Backend Setup Instructions

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the template:
   ```bash
   cp .env.example .env
   ```
4. Fill in `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` in `backend/.env`.
5. Seed the database with the 80 curated questions:
   ```bash
   npm run seed
   ```
6. Start the backend server:
   ```bash
   npm run dev
   ```
   The API will run at `http://localhost:5000`.

---

## Frontend Setup Instructions

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the template:
   ```bash
   cp .env.example .env
   ```
4. Ensure `VITE_API_URL` points to your running backend API (defaults to `http://localhost:5000/api` if omitted in local development).
5. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

---

## MongoDB Atlas Configuration

1. Sign in to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a cluster (M0 Free Tier works well).
2. Under **Database Access**, create a database user with read/write permissions to your database.
3. Under **Network Access**, allow your local IP for development or `0.0.0.0/0` when deploying to Vercel Serverless Functions.
4. Copy your SRV connection string (`mongodb+srv://...`) and set it as `MONGO_URI` in `backend/.env` (locally) and in Vercel Environment Variables (production).
5. Run `npm run seed` from `backend/` once to populate the `questions` collection.

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description | Example Placeholder |
| --- | --- | --- | --- |
| `PORT` | No | Local HTTP port (default `5000`) | `5000` |
| `MONGO_URI` | Yes | MongoDB / MongoDB Atlas connection string | `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/placement-preparation-hub?retryWrites=true&w=majority` |
| `JWT_SECRET` | Yes | Secret key used to sign/verify JWTs | `replace_with_a_long_random_secret_key` |
| `CLIENT_URL` | Recommended | Allowed frontend origin(s), comma-separated | `http://localhost:5173` |
| `SEED_ADMIN_EMAIL` | Optional | Admin email created/promoted during `npm run seed` | `admin@example.com` |
| `SEED_ADMIN_PASSWORD` | Optional | Initial admin password during `npm run seed` | `replace_with_strong_password` |
| `SEED_ADMIN_NAME` | Optional | Display name for seeded admin | `Platform Admin` |

### Frontend (`frontend/.env`)

| Variable | Required | Description | Example Placeholder |
| --- | --- | --- | --- |
| `VITE_API_URL` | Yes (Production) | Base URL of the backend `/api` routes | `http://localhost:5000/api` |

> **Security Note:** Never commit `.env` or `.env.local` files to Git. Both root `.gitignore` and `frontend/.gitignore` exclude environment secret files.

---

## API Endpoints

### Health
- `GET /` — Backend status check
- `GET /api/health` — JSON health payload with timestamp

### Authentication & Profile (`/api/auth`)
- `POST /api/auth/register` *(alias: `POST /register`)* — Register a student account (`name`, `email`, `password`)
- `POST /api/auth/login` *(alias: `POST /login`)* — Authenticate and receive JWT + user profile
- `GET /api/auth/profile` *(alias: `GET /profile`)* — Get current authenticated user profile *(Protected)*
- `PUT /api/auth/profile` — Update profile (`name`, `college`, `branch`, `graduationYear`, `targetRole`, `bio`, `skills`) *(Protected)*
- `PUT /api/auth/password` — Change password (`currentPassword`, `newPassword`) *(Protected)*

### Questions (`/api/questions`)
- `GET /api/questions` *(alias: `GET /questions`)* — List questions with optional query params: `category`, `topic`, `company`, `difficulty`, `type`, `search`
- `GET /api/questions/stats` — Category counts, topic breakdown, and distinct companies
- `GET /api/questions/:id` — Get single question by ID
- `POST /api/questions` — Create question *(Admin)*
- `PUT /api/questions/:id` — Update question *(Admin)*
- `DELETE /api/questions/:id` — Delete question *(Admin)*

### Student Bookmarks & Progress (`/api`)
- `GET /api/bookmarks` — List user's bookmarked questions *(Protected)*
- `POST /api/bookmarks/:questionId` — Bookmark a question *(Protected)*
- `DELETE /api/bookmarks/:questionId` — Remove a bookmark *(Protected)*
- `GET /api/progress` — Get solved question IDs, bookmark IDs, and difficulty/category stats *(Protected)*
- `POST /api/progress/:questionId` — Toggle solved status for a question *(Protected)*

### Admin Management (`/api/admin`)
- `GET /api/admin/stats` — Platform overview (total questions, students, admins, category counts, recent users) *(Admin)*
- `GET /api/admin/users` — List/filter users *(Admin)*
- `PATCH /api/admin/users/:id/role` — Update user role (`student` or `admin`) *(Admin)*
- `DELETE /api/admin/users/:id` — Delete user account *(Admin)*

---

## Authentication & Authorization

- Passwords are hashed with `bcryptjs` (10 salt rounds) before storage.
- Login and registration issue a signed JWT (`7d` expiration) via `jsonwebtoken`.
- Public signup always assigns `role: "student"` and ignores any client-supplied `role` field.
- Protected endpoints require `Authorization: Bearer <token>`, verified by `protect` middleware, which loads the live user record (`select("-password")`) and rejects deleted users or expired tokens with `401`.
- Admin endpoints enforce `adminOnly` middleware (`403` for non-admins), and frontend routes guard `/admin/*` via `AdminRoute`.
- The Axios client attaches the stored JWT automatically and triggers logout if the backend responds with `401`.

---

## Admin Setup Instructions

Because public registration creates `"student"` accounts only, provision your first admin using one of these methods:
1. **Via Seeder Environment Variables (Recommended)**:
   Set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` temporarily in `backend/.env` (or shell environment) and run:
   ```bash
   cd backend
   npm run seed
   ```
   Remove `SEED_ADMIN_PASSWORD` from `.env` afterward.
2. **Via MongoDB Atlas UI**:
   Register normally through `/signup`, then update that user's `role` field from `"student"` to `"admin"` in the `users` collection in MongoDB Atlas. Once logged in as an admin, you can promote/manage other users directly from `/admin/students`.

---

## Local Development Commands

Run backend and frontend in separate terminals:

```bash
# Terminal 1 — Backend
cd backend
npm run dev      # Starts nodemon server on http://localhost:5000
npm start        # Production Node start
npm run seed     # Imports 80 questions (+ optional env admin)
```

```bash
# Terminal 2 — Frontend
cd frontend
npm run dev      # Starts Vite dev server on http://localhost:5173
npm run lint     # Runs ESLint across src/
npm run build    # Builds production bundle into frontend/dist/
npm run preview  # Previews built bundle locally
```

---

## Testing Instructions

1. **Backend Syntax & Integration Verification**:
   - Check backend syntax: `node -c server.js` (and controllers/routes/models).
   - Start backend with a test/Atlas `MONGO_URI` and verify `GET /api/health`, `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/profile`, `GET /api/questions`, `POST /api/bookmarks/:id`, `POST /api/progress/:id`, and admin routes.
2. **Frontend Lint & Production Build**:
   ```bash
   cd frontend
   npm run lint
   npm run build
   ```
3. **Manual UI End-to-End Flow**:
   - Register a new student at `/signup`, verify redirect to `/dashboard`, browse `/dsa/arrays`, toggle `Mark Solved` and `Bookmark`, verify `/bookmarks` and `/profile`, test mobile layout, and verify `/admin` blocks student access while allowing admin logins.

---

## Deployment Guide (Vercel)

This repository is pre-configured for **two separate Vercel projects** from the same GitHub repo (`frontend/` and `backend/`):

1. **Deploy Backend on Vercel**:
   - Import the GitHub repository in Vercel and set **Root Directory** to `backend`.
   - `backend/vercel.json` routes all requests to `backend/api/index.js`, which exports the serverless-safe Express app from `backend/server.js`.
   - Add environment variables in Vercel Project Settings: `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` (your deployed frontend URL).
2. **Deploy Frontend on Vercel**:
   - Import the same GitHub repository as a second Vercel project and set **Root Directory** to `frontend`.
   - Framework Preset: **Vite** | Build Command: `npm run build` | Output Directory: `dist`.
   - `frontend/vercel.json` handles React Router SPA rewrites to `/index.html`.
   - Set `VITE_API_URL` to `https://<your-backend-vercel-domain>/api` and redeploy.
   - <img width="1560" height="877" alt="Screenshot 2026-12-03 112109" src="https://github.com/user-attachments/assets/e5a201c4-d5a6-4339-aa97-8b9b94972294" />
   <img width="1546" height="892" alt="Screenshot 2026-12-03 112148" src="https://github.com/user-attachments/assets/2b8019fc-a10e-4d07-840c-ef7690ebf7ac" />



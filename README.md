# Anu Preetha T — Full-Stack 3D Portfolio

A responsive, interactive 3D personal portfolio and full-stack CMS for **Anu Preetha T** (Computer Science Engineering Student, Chennai Institute of Technology).

---

## Technology Stack

- **Frontend (`client/`)**: React.js, Vite, Tailwind CSS, Framer Motion, Three.js, React Three Fiber, Drei, Lucide React, React Router
- **Backend (`server/`)**: Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, Helmet, Express Rate Limit, Zod, CORS
- **Database**: MongoDB Atlas
- **Deployment**: Vercel (`client/`) + Render (`server/`) + MongoDB Atlas

---

## Project Structure

```text
anu-preetha-portfolio/
├── .gitignore
├── render.yaml             # Render Web Service deployment blueprint
├── README.md
├── client/                 # React + Vite + Three.js frontend
│   ├── public/             # favicon.svg, robots.txt
│   ├── vercel.json         # Vercel SPA routing rewrites
│   ├── .env.example
│   └── src/
│       ├── components/
│       │   ├── admin/      # ProtectedRoute, ProjectsManager, SkillsManager, AchievementsManager, MessagesInbox
│       │   ├── common/     # Navbar, Footer, CustomCursor, ScrollProgress, SectionHeading, ApiErrorState, ErrorBoundary
│       │   ├── sections/   # HeroSection, AboutSection, SkillsSection, ProjectsSection, ProjectModal, EducationSection, AchievementsSection, ContactSection
│       │   └── three/      # HeroCanvas, HeroScene3D (lazy), NeuralCore3D, ParticleField, WebGLFallback
│       ├── context/        # AuthContext
│       ├── hooks/          # useFetch, useWebGLSupport, useReducedMotion
│       ├── pages/          # HomePage, AdminLoginPage, AdminDashboardPage, NotFoundPage
│       ├── services/       # apiClient, portfolioService, adminService
│       ├── styles/         # tokens.css, index.css
│       └── utils/          # constants, validators
└── server/                 # Node.js + Express + Mongoose REST API
    ├── .env.example
    ├── tests/              # api.test.js
    └── src/
        ├── config/         # env.js, db.js, cors.js
        ├── controllers/    # projectController, skillController, achievementController, contactController, adminController
        ├── middleware/     # authMiddleware, rateLimiter, validateMiddleware, errorMiddleware
        ├── models/         # Project, Skill, Achievement, Message, Admin
        ├── routes/         # projectRoutes, skillRoutes, achievementRoutes, contactRoutes, adminRoutes
        ├── seeds/          # seed.js
        └── utils/          # ApiError, asyncHandler, validationSchemas, seedData
```

---

## Running Locally

### 1. Prerequisites
- Node.js `v18+` (verified on `v26.13.0`)
- A **MongoDB Atlas** cluster (or local MongoDB URI)

### 2. Backend Setup (`server/`)
1. Navigate to `server/` and install dependencies:
   ```bash
   cd server
   npm install
   ```
2. Create `server/.env` from `server/.env.example`:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/anu_portfolio?retryWrites=true&w=majority
   JWT_SECRET=replace-with-a-strong-random-secret-at-least-32-chars
   JWT_EXPIRES_IN=7d
   ALLOWED_ORIGINS=http://localhost:5173
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=ReplaceWithStrongPassword123!
   ```
3. Seed initial projects, skills, achievement placeholders, and the admin account:
   ```bash
   npm run seed
   ```
4. Start the Express server:
   ```bash
   npm run dev
   ```
   API runs at `http://localhost:5000/api` (`GET /api/health` verifies readiness).

### 3. Frontend Setup (`client/`)
1. Open a new terminal in `client/` and install dependencies:
   ```bash
   cd client
   npm install
   ```
2. (Optional for local dev) Create `client/.env` from `client/.env.example`. Vite automatically proxies `/api` to `http://localhost:5000` during `npm run dev`.
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`. Admin sign-in is at `http://localhost:5173/admin/login`.

---

## REST API Reference

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server health check |
| `GET` | `/api/projects` | Public | List projects (optional `?category=` / `?status=`) |
| `GET` | `/api/projects/:id` | Public | Fetch single project details |
| `POST` | `/api/projects` | Admin JWT | Create project |
| `PUT` | `/api/projects/:id` | Admin JWT | Update project / status |
| `DELETE` | `/api/projects/:id` | Admin JWT | Delete project |
| `GET` | `/api/skills` | Public | List skills |
| `POST` | `/api/skills` | Admin JWT | Create skill |
| `PUT` | `/api/skills/:id` | Admin JWT | Update skill |
| `DELETE` | `/api/skills/:id` | Admin JWT | Delete skill |
| `GET` | `/api/achievements` | Public | List certifications & achievements |
| `POST` | `/api/achievements` | Admin JWT | Create achievement |
| `PUT` | `/api/achievements/:id` | Admin JWT | Update achievement |
| `DELETE` | `/api/achievements/:id` | Admin JWT | Delete achievement |
| `POST` | `/api/contact` | Public (Rate-limited) | Submit contact message (with honeypot spam check) |
| `POST` | `/api/admin/login` | Public (Rate-limited) | Authenticate admin and issue JWT |
| `GET` | `/api/admin/me` | Admin JWT | Verify current admin session |
| `GET` | `/api/admin/messages` | Admin JWT | List contact inbox messages |
| `PATCH` | `/api/admin/messages/:id/read` | Admin JWT | Mark message as read |
| `DELETE` | `/api/admin/messages/:id` | Admin JWT | Delete message |

---

## Production Deployment Guide

### Step 1: MongoDB Atlas
1. Create a free M0 cluster in MongoDB Atlas.
2. Create a database user with read/write permissions and allow network access (`0.0.0.0/0` for Render or specific egress IPs).
3. Copy the connection string (`mongodb+srv://...`) and run `npm run seed` once against the production `MONGODB_URI` to populate initial projects, skills, achievements, and your admin credentials.

### Step 2: Render (Backend)
1. Push this repository to GitHub.
2. On Render, create a new **Web Service** (or import [`render.yaml`](./render.yaml)):
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/api/health`
3. Add Environment Variables:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your-atlas-uri>`
   - `JWT_SECRET=<strong-random-64-char-secret>`
   - `JWT_EXPIRES_IN=7d`
   - `ALLOWED_ORIGINS=https://<your-vercel-domain>.vercel.app`
4. Deploy and verify `https://<your-render-service>.onrender.com/api/health`.

### Step 3: Vercel (Frontend)
1. On Vercel, import the same GitHub repository:
   - **Root Directory**: `client`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
2. Add Environment Variable:
   - `VITE_API_URL=https://<your-render-service>.onrender.com/api`
3. [`client/vercel.json`](./client/vercel.json) handles SPA rewrites so `/admin` and `/admin/login` work on direct load/refresh.
4. After Vercel deploys, copy your exact `https://...vercel.app` URL into Render's `ALLOWED_ORIGINS` (no trailing slash) and redeploy Render if needed.

---

## Development Roadmap

- [x] **Phase 1**: Architecture, folder structure, and design system
- [x] **Phase 2**: Frontend UI, 3D Hero & animations
- [x] **Phase 3**: Express backend & MongoDB Atlas REST APIs
- [x] **Phase 4**: Frontend-backend integration & Contact form
- [x] **Phase 5**: Secure Admin dashboard & CRUD
- [x] **Phase 6**: End-to-end QA, code-splitting optimization, & deployment configuration

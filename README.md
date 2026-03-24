# Feature Request Tracker

A full-stack web application for managing and tracking feature requests, built with React.js, Node.js/Express, and MySQL.

---

## Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Frontend  | React.js (Create React App) |
| Backend   | Node.js + Express.js        |
| Database  | MySQL                       |
| Workflow  | Git branching + PRs         |

---

## Project Structure

```
feature-tracker/
├── backend/
│   ├── config/
│   │   ├── db.js          # MySQL connection pool
│   │   └── init.js        # Auto-creates DB table on startup
│   ├── middleware/
│   │   └── validation.js  # express-validator rules
│   ├── routes/
│   │   └── features.js    # All CRUD + status endpoints
│   ├── server.js          # Express app entry point
│   ├── .env.example       # Environment variable template
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── FeatureCard.js    # Card with inline status control
    │   │   └── FeatureModal.js   # Create / Edit modal form
    │   ├── hooks/
    │   │   └── useFeatures.js    # Data-fetching custom hook
    │   ├── utils/
    │   │   └── api.js            # Fetch wrapper for all endpoints
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

---

## Setup & Installation

### 1. MySQL Database

```sql
CREATE DATABASE feature_tracker;
```

> The table `feature_requests` is created automatically when the backend starts.

---

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MySQL credentials
npm run dev        # Development (nodemon)
# or
npm start          # Production
```

The API will be running at `http://localhost:5000`.

---

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

The React app will open at `http://localhost:3000`.  
The `proxy` field in `package.json` forwards `/api` calls to the backend automatically.

---

## API Reference

### Base URL: `/api/features`

| Method | Endpoint              | Description                        |
|--------|-----------------------|------------------------------------|
| GET    | `/`                   | List all features (+ `?status=` filter) |
| GET    | `/:id`                | Get single feature request         |
| POST   | `/`                   | Create new feature request         |
| PUT    | `/:id`                | Update a feature request           |
| PATCH  | `/:id/status`         | Update status only                 |
| DELETE | `/:id`                | Delete a feature request           |
| GET    | `/api/health`         | Health check                       |

### Feature Request Schema

```json
{
  "title":       "string (required, max 255 chars)",
  "description": "string (required)",
  "priority":    "Low | Medium | High",
  "status":      "Open | In Progress | Completed"
}
```

### Example: Create Feature Request

```bash
curl -X POST http://localhost:5000/api/features \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Dark mode support",
    "description": "Add a toggle for dark/light theme in settings",
    "priority": "Medium",
    "status": "Open"
  }'
```

---

## Features

- **View** all feature requests in a responsive card grid
- **Create** new requests via a modal form
- **Edit** any request including all fields
- **Delete** with confirmation (double-click to confirm)
- **Update status** inline per card (Open → In Progress → Completed)
- **Filter** by status using the filter bar
- Input **validation** on both frontend and backend
- **Toast notifications** for all actions
- **Error handling** at API and UI level
- **Auto-initializes** the database table on first start

---

## Git Workflow

```
main
├── develop
│   ├── feature/add-feature-crud
│   ├── feature/status-filter
│   └── feature/validation-layer
└── hotfix/...
```

- All features developed in `feature/*` branches
- PRs merged into `develop`, then promoted to `main`
- Commit messages follow conventional commits: `feat:`, `fix:`, `chore:`

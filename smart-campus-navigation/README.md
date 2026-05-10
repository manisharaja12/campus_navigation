# Smart Campus Navigation

Full-stack campus map and directions app: React client, Node/Express API, MongoDB.

## Project structure

```
smart-campus-navigation/
│
├── client/                 # Frontend (React)
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── Navbar.js
│   │   │   ├── SearchBar.js
│   │   │   ├── MapView.js
│   │   │   └── Filters.js
│   │   │
│   │   ├── pages/          # Main pages
│   │   │   ├── Home.js
│   │   │   ├── MapPage.js
│   │   │   ├── Directions.js
│   │   │   └── About.js
│   │   │
│   │   ├── services/       # API calls
│   │   │   └── api.js
│   │   │
│   │   ├── App.js
│   │   └── index.js
│   │
│   └── package.json
│
├── server/                 # Backend (Node + Express)
│   ├── models/             # MongoDB schemas
│   │   ├── Location.js
│   │   └── User.js
│   │
│   ├── routes/             # API routes
│   │   ├── locationRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── controllers/      # Logic
│   │   ├── locationController.js
│   │   └── userController.js
│   │
│   ├── config/             # DB connection
│   │   └── db.js
│   │
│   ├── index.js            # Main server file
│   └── package.json
│
├── .env.example            # Copy to .env and set values
└── README.md
```

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

## Setup

1. **Environment** — Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` and `PORT`.

2. **Server**
   ```bash
   cd server
   npm install
   npm run dev
   ```

3. **Client**
   ```bash
   cd client
   npm install
   npm start
   ```

Default API base URL for the client is `http://localhost:5000/api`; override with `REACT_APP_API_URL` in `client/.env` if needed.

## API overview

- `/api/locations` — campus locations (CRUD as implemented in routes)
- `/api/users` — user-related endpoints

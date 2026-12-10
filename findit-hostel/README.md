# FindIt Hostel

Hostel Lost & Found: **post, prove, match, reunite.**
React + Node.js + Express + PostgreSQL.

## Folder structure

```
findit-hostel/
  client/                 React (Vite) frontend
    src/
      components/         Navbar
      pages/              Login, Register, Home
      api.js              fetch helper
      AuthContext.jsx     login state
  server/                 Express REST API
    src/
      config/db.js        PostgreSQL connection
      controllers/        auth and user logic
      db/                 schema.sql, init.js, seedWarden.js
      middleware/         protect, authorizeRoles, errorHandler
      routes/             auth.routes.js, user.routes.js
      app.js
    test/smoke.test.js    quick automatic API check
    postman/              Postman collection for Sprint 1
    server.js
```

## Setup (Sprint 1)

1. Install Node.js (LTS), PostgreSQL and Git.
2. Create the database:
   ```sql
   CREATE DATABASE findit_hostel;
   ```
3. Server:
   ```bash
   cd server
   npm install
   cp .env.example .env        # then edit DATABASE_URL and JWT_SECRET
   npm run db:init             # creates the users table
   npm run seed:warden         # creates a warden account (see below)
   npm run dev                 # http://localhost:5000
   ```
4. Client (new terminal):
   ```bash
   cd client
   npm install
   npm run dev                 # http://localhost:5173
   ```

Warden account (for testing role access):
`WARDEN_EMAIL=warden@hostel.com WARDEN_PASSWORD=Warden@123 npm run seed:warden`

## Sprint 1 API

| Method | Endpoint | Access | What it does |
|---|---|---|---|
| GET | /api/health | public | server check |
| POST | /api/auth/register | public | create hosteller account |
| POST | /api/auth/login | public | log in, returns token and sets cookie |
| POST | /api/auth/logout | public | clears the cookie |
| GET | /api/auth/me | logged in | current user |
| GET | /api/users | warden only | list all users |

## Testing with Postman

1. Start the server (`npm run dev` in `server/`).
2. In Postman: Import -> `server/postman/FindIt_Hostel_Sprint1.postman_collection.json`.
3. Click the collection -> Run. All 10 requests and 15 checks should pass.
   The requests run in order: do not skip "2. Me without login", it must run before Register.

Quick command-line check: `cd server && npm test`.

## Git workflow for Sprint 1

```bash
git checkout -b feature/sprint-1-auth
# ... commit in small steps (see messages below) ...
git push -u origin feature/sprint-1-auth
git checkout main
git pull origin main
git merge --no-ff feature/sprint-1-auth -m "Merge Sprint 1: accounts and login"
git push origin main
```

Suggested commit messages:
1. `chore: add project folder structure and .gitignore`
2. `chore(server): install express, pg, bcryptjs, jsonwebtoken and other packages`
3. `feat(server): connect to PostgreSQL and add users table schema`
4. `feat(server): add register, login, logout and me endpoints`
5. `feat(server): add protect and role middleware, warden-only users route`
6. `test(server): add smoke test and Postman collection`
7. `feat(client): add React app with login, register and home pages`
8. `docs: add README with setup, API list and git workflow`

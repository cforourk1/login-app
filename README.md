# Login App (Admin / Customer)

A simple authentication system. React frontend, Express backend, Postgres
database. Users sign up and sign in as either **admin** or **customer**.
Passwords are hashed with bcryptjs before they ever reach the database.

No JWT, no sessions — this is the foundation those things get built on later.

## What's inside

```
login-app/
  server/                Express + Postgres API
    db/
      pool.js            one shared Postgres connection
      seed.js            creates the users table (npm run db:reset)
      users.js           all the SQL queries for users
    routes/
      auth.js            /signup and /signin routes
    index.js             starts the server
  client/                Vite + React frontend
    src/
      api.js             all fetch calls live here
      App.jsx            the signup / signin form
      index.css          styles
```

## How it works (the short version)

Sign up:
1. The form sends email, password, and role to the backend.
2. The backend checks the email isn't already taken.
3. bcrypt hashes the password.
4. The user row is saved.

Sign in:
1. The form sends email and password.
2. The backend looks up the user by email.
3. bcrypt compares the typed password to the stored hash.
4. On success it sends back "Welcome Admin" or "Welcome Customer".

## Setup

You'll need Postgres running locally.

### 1. Create the database

```bash
createdb login_app
```

### 2. Backend

```bash
cd server
cp .env.example .env        # then edit .env if your Postgres URL differs
npm install
```

When you run `npm install` you may see audit warnings. Those are about dev
dependencies and are safe to ignore. Do **not** run `npm audit fix --force` —
it can upgrade packages to broken versions and quietly break the app.

Then build the table and start the server:

```bash
npm run db:reset            # creates the users table
npm run dev                 # starts on http://localhost:3000
```

### 3. Frontend (in a second terminal)

```bash
cd client
cp .env.example .env
npm install
npm run dev                 # starts on http://localhost:5173
```

Open the URL Vite prints, and you're running.

## API reference

### POST /api/auth/signup
Body: `{ "email", "password", "role" }` where role is `"admin"` or `"customer"`.
- `201` → `{ user: { id, email, role } }`
- `400` → missing fields or bad role
- `409` → email already exists

### POST /api/auth/signin
Body: `{ "email", "password" }`
- `200` → `{ message: "Welcome Admin", user: {...} }`
- `400` → missing fields
- `401` → wrong email or password

## Security notes

- Passwords are hashed with bcryptjs (10 salt rounds). The plain password is
  never stored.
- All SQL uses parameterized queries (`$1`, `$2`) to prevent SQL injection.
- Sign-in returns the same generic error for "no such email" and "wrong
  password" so attackers can't probe which emails are registered.
- `.env` is gitignored so your database URL never gets committed.

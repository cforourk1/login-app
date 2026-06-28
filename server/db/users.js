import pool from "./pool.js";

// All database access for users lives here, so the routes stay readable.
// We always use parameterized queries ($1, $2...) — never string concatenation —
// because that's what protects against SQL injection.

// Create a new user. Returns the new row (without leaking anything extra).
export async function createUser({ email, hashedPassword, role }) {
  const { rows } = await pool.query(
    `INSERT INTO users (email, password, role)
     VALUES ($1, $2, $3)
     RETURNING id, email, role;`,
    [email, hashedPassword, role]
  );
  return rows[0];
}

// Look up a single user by email. Returns the full row (we need the
// hashed password here so login can compare it). Returns undefined if none.
export async function getUserByEmail(email) {
  const { rows } = await pool.query(
    `SELECT id, email, password, role
     FROM users
     WHERE email = $1;`,
    [email]
  );
  return rows[0];
}

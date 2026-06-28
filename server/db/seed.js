import pool from "./pool.js";

// This script builds the table fresh. Run it once before starting the server,
// or any time you want a clean slate:  npm run db:reset
async function seed() {
  // Drop first so re-running always gives a clean table.
  await pool.query(`DROP TABLE IF EXISTS users;`);

  await pool.query(`
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('admin', 'customer'))
    );
  `);

  console.log("Database reset. 'users' table is ready.");
  await pool.end();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

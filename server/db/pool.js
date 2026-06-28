import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

// One shared connection pool for the whole app.
// DATABASE_URL lives in .env so it never gets committed.
const pool = new pg.Pool({
  connectionString:
    process.env.DATABASE_URL || "postgres://localhost:5432/login_app",
});

export default pool;

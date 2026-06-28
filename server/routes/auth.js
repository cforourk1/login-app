import express from "express";
import bcrypt from "bcryptjs";
import { createUser, getUserByEmail } from "../db/users.js";

const router = express.Router();

// How many "rounds" bcrypt scrambles the password. 10 is a sensible default.
const SALT_ROUNDS = 10;

// POST /api/auth/signup
// Body: { email, password, role }
router.post("/signup", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // 1. Basic validation — make sure nothing is missing.
    if (!email || !password || !role) {
      return res
        .status(400)
        .json({ error: "email, password, and role are all required." });
    }
    if (role !== "admin" && role !== "customer") {
      return res
        .status(400)
        .json({ error: "role must be 'admin' or 'customer'." });
    }

    // 2. Prevent duplicate emails.
    const existing = await getUserByEmail(email);
    if (existing) {
      return res
        .status(409)
        .json({ error: "An account with that email already exists." });
    }

    // 3. Hash the password BEFORE it ever touches the database.
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // 4. Save the user and send back the safe fields.
    const user = await createUser({ email, hashedPassword, role });
    res.status(201).json({ user });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Something went wrong during signup." });
  }
});

// POST /api/auth/signin
// Body: { email, password }
router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "email and password are required." });
    }

    // 1. Find the user. If there's no match, give a generic error.
    //    (We don't say "email not found" vs "wrong password" — telling an
    //     attacker which emails exist is a small security leak.)
    const user = await getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    // 2. Compare the typed password against the stored hash.
    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    // 3. Success. Build the role-specific welcome message.
    const message =
      user.role === "admin" ? "Welcome Admin" : "Welcome Customer";

    res.json({
      message,
      user: { id: user.id, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("Signin error:", err);
    res.status(500).json({ error: "Something went wrong during signin." });
  }
});

export default router;

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/auth.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware (runs on every request, top to bottom):
app.use(cors()); // lets the React app on a different port talk to us
app.use(express.json()); // parses incoming JSON bodies into req.body

// Routes:
app.use("/api/auth", authRouter);

// A tiny health-check so you can confirm the server is alive in the browser.
app.get("/", (req, res) => {
  res.send("Login app API is running.");
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

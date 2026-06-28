import { useState } from "react";
import { signup, signin } from "./api.js";

export default function App() {
  // Which form are we showing? "signin" or "signup".
  const [mode, setMode] = useState("signin");

  // The form fields. One piece of state each.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer"); // only used for signup

  // Feedback for the user.
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Runs when the form is submitted.
  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setMessage("");
    setError("");

    try {
      if (mode === "signup") {
        await signup({ email, password, role });
        setMessage("Account created. You can sign in now.");
        setMode("signin");
        setPassword("");
      } else {
        const data = await signin({ email, password });
        // data.message is "Welcome Admin" or "Welcome Customer"
        setMessage(data.message);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  // Flip between sign in and sign up, clearing old feedback.
  function switchMode(nextMode) {
    setMode(nextMode);
    setMessage("");
    setError("");
  }

  return (
    <main className="card">
      <h1>{mode === "signin" ? "Sign In" : "Sign Up"}</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Role picker only appears when signing up. */}
        {mode === "signup" && (
          <>
            <label htmlFor="role">Role</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="customer">Customer</option>
              <option value="admin">Admin</option>
            </select>
          </>
        )}

        <button type="submit">
          {mode === "signin" ? "Sign In" : "Create Account"}
        </button>
      </form>

      {/* Feedback messages. Only one shows at a time. */}
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      <p className="switch">
        {mode === "signin" ? (
          <>
            Need an account?{" "}
            <button type="button" onClick={() => switchMode("signup")}>
              Sign up
            </button>
          </>
        ) : (
          <>
            Already have one?{" "}
            <button type="button" onClick={() => switchMode("signin")}>
              Sign in
            </button>
          </>
        )}
      </p>
    </main>
  );
}

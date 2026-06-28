// All calls to the backend go through here. Keeping fetch in one file means
// if the URL or headers ever change, you fix it once instead of everywhere.

const API = import.meta.env.VITE_API || "http://localhost:3000/api";

// A small wrapper that POSTs JSON and always returns parsed JSON.
// It throws an Error (with the backend's message) when the response isn't OK,
// so the calling component can just use try/catch.
async function postJSON(path, body) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    // The backend sends { error: "..." } on failure.
    throw new Error(data.error || "Request failed.");
  }
  return data;
}

export function signup({ email, password, role }) {
  return postJSON("/auth/signup", { email, password, role });
}

export function signin({ email, password }) {
  return postJSON("/auth/signin", { email, password });
}

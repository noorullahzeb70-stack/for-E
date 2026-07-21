const BASE = "/api";

async function request(path, { method = "GET", body, token } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json() : null;

  if (!res.ok) {
    throw new Error((data && data.error) || "Something went wrong. Please try again.");
  }
  return data;
}

export const api = {
  register: (payload) => request("/auth/register", { method: "POST", body: payload }),
  login: (payload) => request("/auth/login", { method: "POST", body: payload }),
  me: (token) => request("/auth/me", { token }),
  upgradeDemo: (token) => request("/auth/upgrade-demo", { method: "POST", token }),

  listNotes: (token, search) =>
    request(`/notes${search ? `?search=${encodeURIComponent(search)}` : ""}`, { token }),
  createNote: (token, payload) => request("/notes", { method: "POST", body: payload, token }),
  updateNote: (token, id, payload) => request(`/notes/${id}`, { method: "PUT", body: payload, token }),
  deleteNote: (token, id) => request(`/notes/${id}`, { method: "DELETE", token }),

  chat: (token, payload) => request("/ai/chat", { method: "POST", body: payload, token }),
};

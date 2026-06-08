const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8787/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("adminToken") || "local-admin-token";
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || `request_failed_${response.status}`);
  }
  return response.json();
}

export const adminApi = {
  baseUrl: API_BASE,
  health: () => request("/health"),
  dashboard: () => request("/dashboard"),
  list: (kind, query = "") => request(`/${kind}${query}`),
  createTask: (payload) => request("/tasks", { method: "POST", body: JSON.stringify(payload) }),
  updateAnimal: (id, payload) => request(`/animals/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  reviewReport: (id, payload) => request(`/reports/${id}/review`, { method: "POST", body: JSON.stringify(payload) }),
  updateTask: (id, payload) => request(`/tasks/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  updatePost: (id, payload) => request(`/feed/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  updateUser: (id, payload) => request(`/users/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
};

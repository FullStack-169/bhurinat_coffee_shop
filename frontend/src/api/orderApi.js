const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...options.headers
    }
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const err = new Error(data.message || `Request failed (${response.status})`);
    err.fields = data.fields;
    throw err;
  }
  return response.status === 204 ? null : response.json();
}

export const orderApi = {
  list: ({ signal } = {}) => request("/orders", { signal }),
  get: (id, { signal } = {}) => request(`/orders/${id}`, { signal }),
  create: (draft) => request("/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(draft)
  }),
  remove: (id) => request(`/orders/${id}`, {
    method: "DELETE"
  })
};

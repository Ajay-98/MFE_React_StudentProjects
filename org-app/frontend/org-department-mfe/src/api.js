// Base URL of the api-gateway; all requests from this micro-frontend go through it.
const GATEWAY_BASE_URL = "http://localhost:8080";

async function request(path, options = {}) {
  const res = await fetch(`${GATEWAY_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Request failed: ${res.status} ${res.statusText}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const OrganisationApi = {
  list: () => request("/api/organisations"),
  get: (id) => request(`/api/organisations/${id}`),
  departments: (id) => request(`/api/organisations/${id}/departments`),
  students: (id) => request(`/api/organisations/${id}/students`),
  create: (payload) => request("/api/organisations", { method: "POST", body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/api/organisations/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id) => request(`/api/organisations/${id}`, { method: "DELETE" }),
};

export const DepartmentApi = {
  list: () => request("/api/departments"),
  get: (id) => request(`/api/departments/${id}`),
  students: (id) => request(`/api/departments/${id}/students`),
  create: (payload) => request("/api/departments", { method: "POST", body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/api/departments/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id) => request(`/api/departments/${id}`, { method: "DELETE" }),
};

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

export const StudentApi = {
  // organisationId / departmentId are optional filters, forwarded as query params
  // to student-service (the only source of truth for student data).
  search: ({ organisationId, departmentId } = {}) => {
    const params = new URLSearchParams();
    if (organisationId) params.set("organisationId", organisationId);
    if (departmentId) params.set("departmentId", departmentId);
    const qs = params.toString();
    return request(`/api/students${qs ? `?${qs}` : ""}`);
  },
  get: (id) => request(`/api/students/${id}`),
  create: (payload) => request("/api/students", { method: "POST", body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/api/students/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id) => request(`/api/students/${id}`, { method: "DELETE" }),
};

// Organisations/Departments are owned by org-department-service, but this
// micro-frontend needs them to populate the student form's dropdowns.
export const OrgDeptApi = {
  listOrganisations: () => request("/api/organisations"),
  listDepartments: () => request("/api/departments"),
};

import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { OrgDeptApi, StudentApi } from "../api";

export default function StudentList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const organisationId = searchParams.get("organisationId") || "";
  const departmentId = searchParams.get("departmentId") || "";

  const [students, setStudents] = useState([]);
  const [organisations, setOrganisations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([OrgDeptApi.listOrganisations(), OrgDeptApi.listDepartments()])
      .then(([orgs, depts]) => {
        setOrganisations(orgs);
        setDepartments(depts);
      })
      .catch((e) => setError(e.message));
  }, []);

  const load = () => {
    setLoading(true);
    StudentApi.search({ organisationId, departmentId })
      .then(setStudents)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, [organisationId, departmentId]);

  const orgNameById = useMemo(() => Object.fromEntries(organisations.map((o) => [o.id, o.name])), [organisations]);
  const deptNameById = useMemo(() => Object.fromEntries(departments.map((d) => [d.id, d.name])), [departments]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await StudentApi.remove(id);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Students</h1>
        <Link to="/new" className="btn-primary">+ New Student</Link>
      </div>

      <div style={{ display: "flex", gap: 16, margin: "16px 0" }}>
        <label>
          Organisation{" "}
          <select value={organisationId} onChange={(e) => updateFilter("organisationId", e.target.value)}>
            <option value="">All</option>
            {organisations.map((o) => (
              <option key={o.id} value={o.id}>{o.name}</option>
            ))}
          </select>
        </label>
        <label>
          Department{" "}
          <select value={departmentId} onChange={(e) => updateFilter("departmentId", e.target.value)}>
            <option value="">All</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </label>
      </div>

      {error && <p style={{ color: "#b00020" }}>{error}</p>}
      {loading ? (
        <p>Loading students…</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Organisation</th>
              <th>Department</th>
              <th>Enrolled</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.firstName} {s.lastName}</td>
                <td>{s.email}</td>
                <td>{orgNameById[s.organisationId] || s.organisationId}</td>
                <td>{deptNameById[s.departmentId] || s.departmentId}</td>
                <td>{s.enrollmentDate}</td>
                <td style={{ textAlign: "right" }}>
                  <button onClick={() => navigate(`/${s.id}/edit`)} className="btn-secondary">Edit</button>
                  <button onClick={() => handleDelete(s.id)} className="btn-danger">Delete</button>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr>
                <td colSpan={6}>No students found.</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

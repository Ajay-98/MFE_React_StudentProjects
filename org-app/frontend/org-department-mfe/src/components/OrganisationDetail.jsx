import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DepartmentApi, OrganisationApi } from "../api";

export default function OrganisationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [organisation, setOrganisation] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState(null);

  const load = () => {
    Promise.all([OrganisationApi.get(id), OrganisationApi.departments(id)])
      .then(([org, depts]) => {
        setOrganisation(org);
        setDepartments(depts);
      })
      .catch((e) => setError(e.message));
  };

  useEffect(load, [id]);

  const handleDeleteDept = async (deptId) => {
    if (!window.confirm("Delete this department?")) return;
    try {
      await DepartmentApi.remove(deptId);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleDeleteOrg = async () => {
    if (!window.confirm("Delete this organisation and all its departments?")) return;
    try {
      await OrganisationApi.remove(id);
      navigate("/");
    } catch (e) {
      setError(e.message);
    }
  };

  if (error) return <p style={{ color: "#b00020" }}>{error}</p>;
  if (!organisation) return <p>Loading…</p>;

  return (
    <div>
      <p>
        <Link to="/">&larr; All organisations</Link>
      </p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ marginBottom: 4 }}>{organisation.name}</h1>
          <p style={{ margin: 0, color: "#555" }}>
            {organisation.code} · {organisation.address}
          </p>
        </div>
        <div>
          <Link to={`/${id}/edit`} className="btn-secondary">Edit</Link>
          <button onClick={handleDeleteOrg} className="btn-danger">Delete</button>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 32 }}>
        <h2>Departments</h2>
        <Link to={`/${id}/departments/new`} className="btn-primary">+ New Department</Link>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Code</th>
            <th>Students</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dept) => (
            <tr key={dept.id}>
              <td>{dept.name}</td>
              <td>{dept.code}</td>
              <td>
                <Link to={`/students?departmentId=${dept.id}`}>View students</Link>
              </td>
              <td style={{ textAlign: "right" }}>
                <Link to={`/${id}/departments/${dept.id}/edit`} className="btn-secondary">Edit</Link>
                <button onClick={() => handleDeleteDept(dept.id)} className="btn-danger">Delete</button>
              </td>
            </tr>
          ))}
          {departments.length === 0 && (
            <tr>
              <td colSpan={4}>No departments yet.</td>
            </tr>
          )}
        </tbody>
      </table>

      <p style={{ marginTop: 24 }}>
        <Link to={`/students?organisationId=${id}`}>View all students in this organisation &rarr;</Link>
      </p>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { OrganisationApi } from "../api";

export default function OrganisationList() {
  const [organisations, setOrganisations] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    OrganisationApi.list()
      .then(setOrganisations)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this organisation?")) return;
    try {
      await OrganisationApi.remove(id);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading) return <p>Loading organisations…</p>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Organisations</h1>
        <Link to="/new" className="btn-primary">+ New Organisation</Link>
      </div>
      {error && <p style={{ color: "#b00020" }}>{error}</p>}
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Code</th>
            <th>Address</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {organisations.map((org) => (
            <tr key={org.id}>
              <td>
                <Link to={`/${org.id}`}>{org.name}</Link>
              </td>
              <td>{org.code}</td>
              <td>{org.address}</td>
              <td style={{ textAlign: "right" }}>
                <button onClick={() => handleDelete(org.id)} className="btn-danger">
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {organisations.length === 0 && (
            <tr>
              <td colSpan={4}>No organisations yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

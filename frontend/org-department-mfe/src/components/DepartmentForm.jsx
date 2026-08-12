import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DepartmentApi } from "../api";

const emptyForm = (organisationId) => ({ name: "", code: "", organisationId });

export default function DepartmentForm() {
  const { orgId, deptId } = useParams();
  const isEdit = Boolean(deptId);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm(orgId));
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      DepartmentApi.get(deptId).then((dept) =>
        setForm({ name: dept.name, code: dept.code, organisationId: dept.organisationId })
      );
    }
  }, [deptId]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload = { ...form, organisationId: Number(form.organisationId) };
      if (isEdit) {
        await DepartmentApi.update(deptId, payload);
      } else {
        await DepartmentApi.create(payload);
      }
      navigate(`../${orgId}`);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1>{isEdit ? "Edit Department" : "New Department"}</h1>
      {error && <p style={{ color: "#b00020" }}>{error}</p>}
      <form onSubmit={handleSubmit} className="form">
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required maxLength={150} />
        </label>
        <label>
          Code
          <input name="code" value={form.code} onChange={handleChange} required maxLength={30} />
        </label>
        <div>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </button>
          <button type="button" onClick={() => navigate(`../${orgId}`)} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

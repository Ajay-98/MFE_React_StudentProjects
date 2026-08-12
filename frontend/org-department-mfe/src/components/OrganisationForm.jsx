import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { OrganisationApi } from "../api";

const EMPTY = { name: "", code: "", address: "" };

export default function OrganisationForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      OrganisationApi.get(id).then((org) =>
        setForm({ name: org.name, code: org.code, address: org.address || "" })
      );
    }
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (isEdit) {
        await OrganisationApi.update(id, form);
      } else {
        await OrganisationApi.create(form);
      }
      navigate("..");
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1>{isEdit ? "Edit Organisation" : "New Organisation"}</h1>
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
        <label>
          Address
          <input name="address" value={form.address} onChange={handleChange} maxLength={255} />
        </label>
        <div>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </button>
          <button type="button" onClick={() => navigate("..")} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

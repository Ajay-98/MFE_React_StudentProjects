import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { OrgDeptApi, StudentApi } from "../api";

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  organisationId: "",
  departmentId: "",
  enrollmentDate: "",
};

export default function StudentForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [organisations, setOrganisations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    OrgDeptApi.listOrganisations().then(setOrganisations).catch((e) => setError(e.message));
    OrgDeptApi.listDepartments().then(setDepartments).catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    if (isEdit) {
      StudentApi.get(id).then((s) =>
        setForm({
          firstName: s.firstName,
          lastName: s.lastName,
          email: s.email,
          organisationId: String(s.organisationId),
          departmentId: String(s.departmentId),
          enrollmentDate: s.enrollmentDate || "",
        })
      );
    }
  }, [id]);

  const departmentsForOrg = departments.filter(
    (d) => !form.organisationId || String(d.organisationId) === String(form.organisationId)
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "organisationId" ? { departmentId: "" } : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload = {
        ...form,
        organisationId: Number(form.organisationId),
        departmentId: Number(form.departmentId),
        enrollmentDate: form.enrollmentDate || null,
      };
      if (isEdit) {
        await StudentApi.update(id, payload);
      } else {
        await StudentApi.create(payload);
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
      <h1>{isEdit ? "Edit Student" : "New Student"}</h1>
      {error && <p style={{ color: "#b00020" }}>{error}</p>}
      <form onSubmit={handleSubmit} className="form">
        <label>
          First name
          <input name="firstName" value={form.firstName} onChange={handleChange} required maxLength={100} />
        </label>
        <label>
          Last name
          <input name="lastName" value={form.lastName} onChange={handleChange} required maxLength={100} />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required maxLength={150} />
        </label>
        <label>
          Organisation
          <select name="organisationId" value={form.organisationId} onChange={handleChange} required>
            <option value="" disabled>Select organisation</option>
            {organisations.map((o) => (
              <option key={o.id} value={o.id}>{o.name}</option>
            ))}
          </select>
        </label>
        <label>
          Department
          <select name="departmentId" value={form.departmentId} onChange={handleChange} required>
            <option value="" disabled>Select department</option>
            {departmentsForOrg.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </label>
        <label>
          Enrollment date
          <input type="date" name="enrollmentDate" value={form.enrollmentDate} onChange={handleChange} />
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

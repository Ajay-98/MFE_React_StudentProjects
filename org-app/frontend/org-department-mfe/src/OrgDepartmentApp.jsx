import React from "react";
import { Routes, Route } from "react-router-dom";
import "./styles.css";
import OrganisationList from "./components/OrganisationList";
import OrganisationForm from "./components/OrganisationForm";
import OrganisationDetail from "./components/OrganisationDetail";
import DepartmentForm from "./components/DepartmentForm";

export default function OrgDepartmentApp() {
  return (
    <Routes>
      <Route path="/" element={<OrganisationList />} />
      <Route path="/new" element={<OrganisationForm />} />
      <Route path="/:id" element={<OrganisationDetail />} />
      <Route path="/:id/edit" element={<OrganisationForm />} />
      <Route path="/:orgId/departments/new" element={<DepartmentForm />} />
      <Route path="/:orgId/departments/:deptId/edit" element={<DepartmentForm />} />
    </Routes>
  );
}

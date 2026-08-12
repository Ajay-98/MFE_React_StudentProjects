import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import OrgDepartmentApp from "./OrgDepartmentApp";

// Standalone entry point, used only when this micro-frontend is run on its
// own (npm start) rather than composed inside the shell. The shell provides
// its own BrowserRouter, so OrgDepartmentApp itself stays router-agnostic.
//
// In-app links like "View students" point at "/students", which only exists
// as a route once the shell composes this app together with students-mfe.
// Standalone, that path would otherwise fall through to OrgDepartmentApp's
// "/:id" route and get treated as an organisation id. Send it to the
// students-mfe dev server instead so the link still works while developing
// this app in isolation.
function RedirectToStudentsMfe() {
  useEffect(() => {
    window.location.href = "http://localhost:3002" + window.location.search;
  }, []);
  return <p style={{ padding: 24 }}>Redirecting to the Students micro-frontend…</p>;
}

const container = document.getElementById("root");
createRoot(container).render(
  <BrowserRouter>
    <Routes>
      <Route path="/students" element={<RedirectToStudentsMfe />} />
      <Route path="/*" element={<OrgDepartmentApp />} />
    </Routes>
  </BrowserRouter>
);

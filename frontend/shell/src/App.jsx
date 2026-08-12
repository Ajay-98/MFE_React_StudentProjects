import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary";

const OrgDepartmentApp = lazy(() => import("orgDepartmentMfe/OrgDepartmentApp"));
const StudentsApp = lazy(() => import("studentsMfe/StudentsApp"));

function Loading({ label }) {
  return <div style={{ padding: 24 }}>Loading {label}…</div>;
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <nav
          style={{
            width: 220,
            padding: "24px 16px",
            background: "#1a1a2e",
            color: "#fff",
          }}
        >
          <h2 style={{ fontSize: 18, marginTop: 0 }}>Org App</h2>
          <NavStyles />
          <NavLink to="/organisations" className="nav-link">
            Organisations & Departments
          </NavLink>
          <NavLink to="/students" className="nav-link">
            Students
          </NavLink>
        </nav>
        <main style={{ flex: 1, padding: 24 }}>
          <Routes>
            <Route path="/" element={<Navigate to="/organisations" replace />} />
            <Route
              path="/organisations/*"
              element={
                <ErrorBoundary label="Organisations & Departments" devUrl="http://localhost:3001">
                  <Suspense fallback={<Loading label="Organisations & Departments" />}>
                    <OrgDepartmentApp />
                  </Suspense>
                </ErrorBoundary>
              }
            />
            <Route
              path="/students/*"
              element={
                <ErrorBoundary label="Students" devUrl="http://localhost:3002">
                  <Suspense fallback={<Loading label="Students" />}>
                    <StudentsApp />
                  </Suspense>
                </ErrorBoundary>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

function NavStyles() {
  return (
    <style>{`
      .nav-link { display: block; padding: 10px 12px; margin-bottom: 4px; border-radius: 6px; color: #cfd2e3; text-decoration: none; }
      .nav-link:hover { background: #2b2b45; color: #fff; }
      .nav-link.active { background: #4f5bd5; color: #fff; }
    `}</style>
  );
}

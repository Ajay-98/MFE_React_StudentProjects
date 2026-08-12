import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import OrgDepartmentApp from "./OrgDepartmentApp";

// Standalone entry point, used only when this micro-frontend is run on its
// own (npm start) rather than composed inside the shell. The shell provides
// its own BrowserRouter, so OrgDepartmentApp itself stays router-agnostic.
const container = document.getElementById("root");
createRoot(container).render(
  <BrowserRouter>
    <OrgDepartmentApp />
  </BrowserRouter>
);

import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import StudentsApp from "./StudentsApp";

// Standalone entry point, used only when this micro-frontend is run on its
// own (npm start) rather than composed inside the shell.
const container = document.getElementById("root");
createRoot(container).render(
  <BrowserRouter>
    <StudentsApp />
  </BrowserRouter>
);

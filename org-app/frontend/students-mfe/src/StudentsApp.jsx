import React from "react";
import { Routes, Route } from "react-router-dom";
import "./styles.css";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";

export default function StudentsApp() {
  return (
    <Routes>
      <Route path="/" element={<StudentList />} />
      <Route path="/new" element={<StudentForm />} />
      <Route path="/:id/edit" element={<StudentForm />} />
    </Routes>
  );
}

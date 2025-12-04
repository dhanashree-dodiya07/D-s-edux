// RequireAuth.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function RequireAuth() {
  const token = localStorage.getItem("token"); // same key as your HomePage

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
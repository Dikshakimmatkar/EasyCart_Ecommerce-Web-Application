import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Check if user is logged in by looking for a token in localStorage
  const token = localStorage.getItem("token");

  // If token exists, render the child components, otherwise redirect to login page
  return token ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;

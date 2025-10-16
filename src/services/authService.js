import axios from "axios";

const API_URL = "http://localhost:8080/auth";

// Register user
export const register = async (userData) => {
  const res = await axios.post(`${API_URL}/register`, userData);
  // Save token in localStorage
  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
  }
  return res.data;
};

// Login user
export const login = async (userData) => {
  const res = await axios.post(`${API_URL}/login`, userData);
  // Save token in localStorage
  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
  }
  return res.data;
};

// Logout user
export const logout = () => {
  localStorage.removeItem("token");
};

// Helper to get auth header
export const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  if (token) {
    return { Authorization: `Bearer ${token}` };
  }
  return {};
};

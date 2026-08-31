import api from "./api";

// Login user
export const loginUser = async (email, password) => {
  const response = await api.post("/auth/login", {
    email,
    password,
  });

  // Save JWT token
  if (response.data.token) {
    localStorage.setItem("token", response.data.token);
  }

  return response.data;
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("token");
};

// Get stored token
export const getToken = () => {
  return localStorage.getItem("token");
};
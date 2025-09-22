import axios from "axios";

export const API_BASE = "http://localhost:5000";

export async function registerUser(userData) {
  return (await axios.post(`${API_BASE}/api/auth/register`, userData)).data;
}

export async function loginUser(userData) {
  return (await axios.post(`${API_BASE}/api/auth/login`, userData)).data;
}

export async function fetchCourses(token) {
  return (await axios.get(`${API_BASE}/api/courses`, {
    headers: { Authorization: `Bearer ${token}` }
  })).data;
}

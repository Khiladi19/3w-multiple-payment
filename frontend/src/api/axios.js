import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true // cookie-based auth
});
console.log("env file",import.meta.env.VITE_API_URL);

export default api;

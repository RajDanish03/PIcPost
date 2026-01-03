import axios from "axios";

// Axios instance with base URL
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Add interceptor to include token from localStorage automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // get token
  if (token) {
    config.headers["x-auth-token"] = token; // attach token to every request
  }
  return config;
});

// Posts
export const getPosts = () => API.get("/posts");
export const createPost = (postData) => API.post("/posts", postData);

// Comments
export const getComments = (postId) => API.get(`/comments/${postId}`);
export const addComment = (postId, text) => API.post(`/comments/${postId}`, { text });

// Signup/Login (optional)
export const loginUser = (email, password) => API.post("localhost:5000/api/auth/login", { email, password });

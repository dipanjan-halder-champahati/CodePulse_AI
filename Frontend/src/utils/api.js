import axios from "axios";

// Prefer env var for backend base URL; fallback to localhost for dev
const API_BASE_URL =
  (typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_BACKEND_URL) ||
  "http://localhost:9000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Attach token if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function getCodeReview(code) {
  const response = await apiClient.post("/ai/get-review", { code });
  return response.data;
}

export async function getCredits() {
  const response = await apiClient.get("/ai/credits");
  return response.data;
}

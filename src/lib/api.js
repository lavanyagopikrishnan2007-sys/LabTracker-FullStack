import axios from "axios";

// Approved API domains
const ALLOWED_DOMAINS = [
  "http://localhost:5000"
];

// Create Axios instance
const api = axios.create({
  baseURL: "http://localhost:5000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  }
});

// Domain whitelist interceptor
api.interceptors.request.use(
  (config) => {
    const requestURL = new URL(
      config.url,
      config.baseURL
    );

    if (!ALLOWED_DOMAINS.includes(requestURL.origin)) {
      throw new Error("Request blocked: Unapproved API domain");
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
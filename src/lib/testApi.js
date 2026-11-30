import api from "./api";

export const checkBackend = async () => {
  try {
    const response = await api.get("/api/health");

    console.log("Backend response:", response.data);

  } catch (error) {
    console.error("API Error:", error.message);
  }
};
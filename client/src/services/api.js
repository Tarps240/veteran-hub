// api.js

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";
  
export async function getApiHealth() {
  const response = await fetch(`${API_BASE_URL}/api/health`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.ststus}`);
  }

  return response.json();
}
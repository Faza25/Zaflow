export const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

export async function apiRequest(path, options = {}, token) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token || ""}`,
      ...options.headers,
    },
  });
  if (response.status === 204) return null;
  const data = await response
    .json()
    .catch(() => ({ message: "Server tidak merespons dengan benar." }));
  if (!response.ok) {
    throw new Error(
      Object.values(data.errors || {}).flat()[0] ||
        data.message ||
        "Terjadi kesalahan.",
    );
  }
  return data;
}

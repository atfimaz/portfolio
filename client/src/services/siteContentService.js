import api from "../api/client";

export async function getSiteContent() {
  const response = await api.get("/site-content");
  return response.data?.data ?? response.data;
}

export async function updateSiteContent(payload) {
  const response = await api.put("/site-content", payload);
  return response.data?.data ?? response.data;
}

export async function resetSiteContent() {
  const response = await api.post("/site-content/reset");
  return response.data?.data ?? response.data;
}

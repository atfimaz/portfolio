import api from "../api/client";

export async function getProjects() {
  const response = await api.get("/projects");
  return response.data?.data ?? response.data;
}

export async function getProjectById(id) {
  const response = await api.get(`/projects/${id}`);
  return response.data?.data ?? response.data;
}

export async function createProject(payload) {
  const response = await api.post("/projects", payload);
  return response.data?.data ?? response.data;
}

export async function updateProject(id, payload) {
  const response = await api.put(`/projects/${id}`, payload);
  return response.data?.data ?? response.data;
}

export async function deleteProject(id) {
  const response = await api.delete(`/projects/${id}`);
  return response.data;
}

import api from "../api/client";

export async function getResumeUrl() {
  const response = await api.get("/resume");
  const resumeUrl = response.data?.resumeUrl;

  if (!resumeUrl) {
    throw new Error("Resume URL not available");
  }

  return resumeUrl;
}

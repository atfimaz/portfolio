function resolveApiBaseUrl() {
  const raw = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  const trimmed = String(raw).trim().replace(/\/$/, "");

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

export function getResumeDownloadUrl(url, filename = "resume.pdf") {
  if (!url) return "";

  if (url.includes("/api/resume/download")) {
    const parsed = new URL(url, window.location.origin);
    if (!parsed.searchParams.get("filename")) {
      parsed.searchParams.set("filename", filename);
    }
    return parsed.toString();
  }

  const apiBase = resolveApiBaseUrl();
  const params = new URLSearchParams({
    url,
    filename,
  });

  return `${apiBase}/resume/download?${params.toString()}`;
}

export async function downloadResume(url, filename = "resume.pdf") {
  const downloadUrl = getResumeDownloadUrl(url, filename);

  try {
    const response = await fetch(downloadUrl);
    if (!response.ok) throw new Error("Download failed");

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  } catch {
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
    link.target = "_blank";
    link.rel = "noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
}

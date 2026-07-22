function resolveApiBaseUrl() {
  const raw = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  const trimmed = String(raw).trim().replace(/\/$/, "");

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

function extractPublicId(url = "") {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const fromQuery = parsed.searchParams.get("publicId");
    if (fromQuery) return decodeURIComponent(fromQuery);
  } catch {
    // Continue with other parsing strategies.
  }

  if (url.includes("cloudinary.com")) {
    const match = url.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\?|#|$)/);
    if (match?.[1]) {
      return decodeURIComponent(match[1]);
    }
  }

  return decodeURIComponent(url);
}

export function getResumeDownloadUrl(url, filename = "resume.pdf") {
  if (!url) return "";

  const apiBase = resolveApiBaseUrl();
  const params = new URLSearchParams({ filename });

  const publicId = extractPublicId(url);
  if (publicId) {
    params.set("publicId", publicId);
  } else {
    params.set("url", url);
  }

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
    window.open(downloadUrl, "_blank", "noopener,noreferrer");
  }
}

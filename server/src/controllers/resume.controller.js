const cloudinary = require("../config/cloudinary");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

function getRequestBaseUrl(req) {
  const protocol =
    req.get("x-forwarded-proto")?.split(",")[0]?.trim() || req.protocol;
  return `${protocol}://${req.get("host")}`;
}

function extractPublicId(value = "") {
  if (!value) return null;

  try {
    const parsed = new URL(value, "http://localhost");
    const fromQuery = parsed.searchParams.get("publicId");
    if (fromQuery) return decodeURIComponent(fromQuery);
  } catch {
    // Not a URL — continue with raw value handling.
  }

  if (value.includes("cloudinary.com")) {
    const match = value.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\?|#|$)/);
    if (match?.[1]) {
      return decodeURIComponent(match[1]);
    }
  }

  return decodeURIComponent(value);
}

function getSignedResumeUrl(publicId) {
  const normalizedId = extractPublicId(publicId);

  if (!normalizedId) {
    return null;
  }

  return cloudinary.utils.private_download_url(normalizedId, "pdf", {
    resource_type: "raw",
    type: "upload",
    attachment: true,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
  });
}

const downloadResume = asyncHandler(async (req, res) => {
  const { publicId, url } = req.query;
  const filename = String(req.query.filename || "resume.pdf").replace(
    /[^\w.\-]/g,
    "",
  );

  const source = publicId || url;

  if (!source) {
    throw new ApiError(400, "Resume reference is required.");
  }

  let fetchUrl = getSignedResumeUrl(source);

  if (!fetchUrl && url) {
    let legacyUrl = decodeURIComponent(url);

    if (legacyUrl.startsWith("/")) {
      legacyUrl = `${getRequestBaseUrl(req)}${legacyUrl}`;
    }

    if (
      legacyUrl.includes("cloudinary.com") &&
      legacyUrl.includes("/upload/") &&
      !legacyUrl.includes("fl_attachment")
    ) {
      legacyUrl = legacyUrl.replace("/upload/", "/upload/fl_attachment/");
    }

    fetchUrl = legacyUrl;
  }

  if (!fetchUrl) {
    throw new ApiError(400, "Unable to resolve resume file.");
  }

  const response = await fetch(fetchUrl);

  if (!response.ok) {
    throw new ApiError(
      404,
      "Resume file not found. Please re-upload your resume in Admin → Profile.",
    );
  }

  const buffer = Buffer.from(await response.arrayBuffer());

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${filename.endsWith(".pdf") ? filename : `${filename}.pdf`}"`,
  );
  res.send(buffer);
});

module.exports = {
  downloadResume,
  getRequestBaseUrl,
  extractPublicId,
};

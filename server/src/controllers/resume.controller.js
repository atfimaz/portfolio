const cloudinary = require("../config/cloudinary");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

const downloadResume = asyncHandler(async (req, res) => {
  const { publicId, url } = req.query;
  const filename = String(req.query.filename || "resume.pdf").replace(
    /[^\w.\-]/g,
    "",
  );

  let fetchUrl = null;

  if (publicId) {
    fetchUrl = cloudinary.url(decodeURIComponent(publicId), {
      resource_type: "raw",
      type: "upload",
      secure: true,
    });
  } else if (url) {
    fetchUrl = decodeURIComponent(url);

    if (fetchUrl.startsWith("/")) {
      const base = `${req.protocol}://${req.get("host")}`;
      fetchUrl = `${base}${fetchUrl}`;
    }

    if (
      fetchUrl.includes("cloudinary.com") &&
      fetchUrl.includes("/upload/") &&
      !fetchUrl.includes("fl_attachment")
    ) {
      fetchUrl = fetchUrl.replace("/upload/", "/upload/fl_attachment/");
    }
  }

  if (!fetchUrl) {
    throw new ApiError(400, "Resume reference is required.");
  }

  const response = await fetch(fetchUrl);

  if (!response.ok) {
    throw new ApiError(404, "Resume file not found. Please re-upload your resume.");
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
};

const fs = require("fs");
const path = require("path");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

const RESUME_DIR = path.join(__dirname, "..", "..", "uploads", "resumes");
const RESUME_FILENAME = "resume.pdf";

const downloadResume = asyncHandler(async (req, res) => {
  const filename = String(req.query.filename || "resume.pdf").replace(
    /[^\w.\-]/g,
    "",
  );
  const filepath = path.join(RESUME_DIR, RESUME_FILENAME);

  if (!fs.existsSync(filepath)) {
    throw new ApiError(
      404,
      "Resume file not found. Please re-upload your resume in Admin → Profile.",
    );
  }

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${filename.endsWith(".pdf") ? filename : `${filename}.pdf`}"`,
  );
  res.sendFile(filepath);
});

module.exports = {
  downloadResume,
};

const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

const getResume = asyncHandler(async (req, res) => {
  const resumeUrl = process.env.RESUME_URL?.trim();

  if (!resumeUrl) {
    throw new ApiError(404, "Resume URL is not configured.");
  }

  res.status(200).json({
    success: true,
    resumeUrl,
  });
});

module.exports = {
  getResume,
};

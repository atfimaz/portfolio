const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const siteContentService = require("../services/siteContent.service");

const getSiteContent = asyncHandler(async (req, res) => {
  const content = await siteContentService.getSiteContent();

  res
    .status(200)
    .json(new ApiResponse(200, "Site content fetched successfully.", content));
});

const updateSiteContent = asyncHandler(async (req, res) => {
  const content = await siteContentService.updateSiteContent(req.body);

  res
    .status(200)
    .json(new ApiResponse(200, "Site content updated successfully.", content));
});

const resetSiteContent = asyncHandler(async (req, res) => {
  const content = await siteContentService.resetSiteContent();

  res
    .status(200)
    .json(new ApiResponse(200, "Site content reset successfully.", content));
});

module.exports = {
  getSiteContent,
  updateSiteContent,
  resetSiteContent,
};

const cloudinary = require("../config/cloudinary");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const { getRequestBaseUrl } = require("./resume.controller");

const uploadToCloudinary = (file, options) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );

    stream.end(file.buffer);
  });
};

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "File is required.");
  }

  if (req.file.mimetype === "application/pdf") {
    const result = await uploadToCloudinary(req.file, {
      folder: "portfolio-cms/resumes",
      resource_type: "raw",
      format: "pdf",
    });

    const base = getRequestBaseUrl(req);
    const downloadUrl = `${base}/api/resume/download?publicId=${encodeURIComponent(result.public_id)}`;

    return res.status(201).json(
      new ApiResponse(201, "Resume uploaded successfully.", {
        url: result.secure_url,
        downloadUrl,
        publicId: result.public_id,
        resourceType: "raw",
      }),
    );
  }

  const result = await uploadToCloudinary(req.file, {
    folder: "portfolio-cms/projects",
    resource_type: "image",
  });

  res.status(201).json(
    new ApiResponse(201, "File uploaded successfully.", {
      url: result.secure_url,
      downloadUrl: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      resourceType: result.resource_type,
    }),
  );
});

module.exports = {
  uploadImage,
};

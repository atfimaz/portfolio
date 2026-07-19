const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const cloudinary = require("../config/cloudinary");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");

// Free Cloudinary accounts block public PDF delivery (401), so resumes
// are stored on this server and served from /uploads instead.
const RESUME_DIR = path.join(__dirname, "..", "..", "uploads", "resumes");

const savePdfLocally = (file, req) => {
  fs.mkdirSync(RESUME_DIR, { recursive: true });

  const filename = `resume-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.pdf`;
  fs.writeFileSync(path.join(RESUME_DIR, filename), file.buffer);

  const base = `${req.protocol}://${req.get("host")}`;
  const url = `${base}/uploads/resumes/${filename}`;

  return { url, downloadUrl: url, publicId: filename, resourceType: "pdf" };
};

const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "portfolio-cms/projects",
        resource_type: "image",
      },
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
    const pdf = savePdfLocally(req.file, req);

    return res
      .status(201)
      .json(new ApiResponse(201, "Resume uploaded successfully.", pdf));
  }

  const result = await uploadToCloudinary(req.file);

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

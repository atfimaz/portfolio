const fs = require("fs");
const path = require("path");
const cloudinary = require("../config/cloudinary");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const { getRequestBaseUrl } = require("../utils/request");

const RESUME_DIR = path.join(__dirname, "..", "..", "uploads", "resumes");
const RESUME_FILENAME = "resume.pdf";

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

const clearResumeDir = () => {
  fs.mkdirSync(RESUME_DIR, { recursive: true });

  for (const file of fs.readdirSync(RESUME_DIR)) {
    fs.unlinkSync(path.join(RESUME_DIR, file));
  }
};

const savePdfLocally = (file, req) => {
  clearResumeDir();

  const filepath = path.join(RESUME_DIR, RESUME_FILENAME);
  fs.writeFileSync(filepath, file.buffer);

  const base = getRequestBaseUrl(req);
  const url = `${base}/uploads/resumes/${RESUME_FILENAME}`;
  const downloadUrl = `${base}/api/resume/download`;

  return {
    url,
    downloadUrl,
    publicId: RESUME_FILENAME,
    resourceType: "pdf",
  };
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

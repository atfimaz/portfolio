const multer = require("multer");
const ApiError = require("../utils/apiError");

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
  "application/pdf",
];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB (images + resume PDFs)
  },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      return cb(
        new ApiError(
          400,
          "Only JPEG, PNG, WebP, GIF, AVIF images or PDF files are allowed.",
        ),
      );
    }

    cb(null, true);
  },
});

module.exports = upload;

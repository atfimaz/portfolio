const express = require("express");

const router = express.Router();

const uploadController = require("../controllers/upload.controller");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const upload = require("../middleware/upload");

router.post(
  "/",
  auth,
  authorize("ADMIN"),
  upload.single("image"),
  uploadController.uploadImage,
);

module.exports = router;

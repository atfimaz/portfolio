const express = require("express");
const router = express.Router();

const siteContentController = require("../controllers/siteContent.controller");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");

router.get("/", siteContentController.getSiteContent);

router.put(
  "/",
  auth,
  authorize("ADMIN"),
  siteContentController.updateSiteContent,
);

router.post(
  "/reset",
  auth,
  authorize("ADMIN"),
  siteContentController.resetSiteContent,
);

module.exports = router;

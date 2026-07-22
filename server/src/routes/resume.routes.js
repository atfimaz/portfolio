const express = require("express");
const router = express.Router();
const resumeController = require("../controllers/resume.controller");

router.get("/", resumeController.getResume);

module.exports = router;

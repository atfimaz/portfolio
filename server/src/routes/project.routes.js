const express = require("express");

const router = express.Router();

const projectController = require("../controllers/project.controller");
const validate = require("../middleware/validate");

const { createProjectSchema } = require("../validators/project.validator");

const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");

router.get("/", projectController.getProjects);
router.get("/:id", projectController.getProject);

router.post(
  "/",
  auth,
  authorize("ADMIN"),
  validate(createProjectSchema),
  projectController.createProject,
);

router.put(
  "/:id",
  auth,
  authorize("ADMIN"),
  validate(createProjectSchema),
  projectController.updateProject,
);

router.delete(
  "/:id",
  auth,
  authorize("ADMIN"),
  projectController.deleteProject,
);

module.exports = router;

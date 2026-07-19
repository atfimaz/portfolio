const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const { loginSchema } = require("../validators/auth.validator");

router.post("/login", validate(loginSchema), authController.login);
router.get("/me", auth, authController.getCurrentUser);

module.exports = router;

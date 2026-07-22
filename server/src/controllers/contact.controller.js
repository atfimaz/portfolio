const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const ApiError = require("../utils/apiError");
const { sendContactEmail } = require("../services/mail.service");

const submitContact = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    throw new ApiError(400, "All fields are required.");
  }

  await sendContactEmail({ name, email, message });

  res
    .status(200)
    .json(new ApiResponse(200, "Message sent successfully."));
});

module.exports = {
  submitContact,
};

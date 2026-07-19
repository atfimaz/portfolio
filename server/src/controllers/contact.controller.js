const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const ApiError = require("../utils/apiError");

const submitContact = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    throw new ApiError(400, "All fields are required.");
  }

  res.status(200).json(
    new ApiResponse(200, "Message received successfully.", {
      name,
      email,
      message,
    }),
  );
});

module.exports = {
  submitContact,
};

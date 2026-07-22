const { Resend } = require("resend");
const ApiError = require("../utils/apiError");

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const sendContactEmail = async ({ name, email, message }) => {
  if (!resend) {
    throw new ApiError(
      500,
      "Email is not configured. Add RESEND_API_KEY to the server environment.",
    );
  }

  const to = process.env.CONTACT_TO_EMAIL || process.env.ADMIN_EMAIL;
  const from =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!to) {
    throw new ApiError(
      500,
      "Email recipient is not configured. Add CONTACT_TO_EMAIL to the server environment.",
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const { data, error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
        <h2 style="margin-bottom: 8px;">New contact form message</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap; background: #f8fafc; padding: 16px; border-radius: 12px;">
          ${safeMessage}
        </p>
      </div>
    `,
    text: `New contact form message\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
  });

  if (error) {
    throw new ApiError(502, error.message || "Unable to send email.");
  }

  return data;
};

module.exports = {
  sendContactEmail,
};

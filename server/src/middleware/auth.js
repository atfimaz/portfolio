const supabase = require("../config/supabase");

const auth = async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  const token = header.split(" ")[1];

  if (token.startsWith("local-admin:")) {
    try {
      const decoded = Buffer.from(
        token.replace("local-admin:", ""),
        "base64",
      ).toString("utf8");
      const [id, email, role] = decoded.split(":");

      if (!id || !email || !role) {
        throw new Error("Invalid local admin token");
      }

      req.user = {
        // Matches the authId used when the local admin row is upserted at login,
        // so authorize() can look the user up by authId like Supabase tokens.
        id: "local-admin",
        dbId: Number(id),
        email,
        role,
      };

      return next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token.",
      });
    }
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);

  if (error || !user) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }

  req.user = user;

  next();
};

module.exports = auth;

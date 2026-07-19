const prisma = require("../config/prisma");

const authorize = (...roles) => {
  return async (req, res, next) => {
    const user = await prisma.user.findUnique({
      where: {
        authId: req.user.id,
      },
    });

    if (!user) {
      return res.status(403).json({
        success: false,
        message: "Access denied.",
      });
    }

    if (!roles.includes(user.role)) {
      return res.status(403).json({
        success: false,
        message: "Insufficient permissions.",
      });
    }

    req.dbUser = user;

    next();
  };
};

module.exports = authorize;

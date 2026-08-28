import { getAuth } from "@clerk/express";

const clerkAuth = async(req, res, next) => {
  const { isAuthenticated, userId  } = getAuth(req);

  if (!isAuthenticated || !userId) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Please login.",
    });
  }

  req.userId = userId;

  next();
};

export default clerkAuth;
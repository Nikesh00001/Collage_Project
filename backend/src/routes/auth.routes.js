import express from "express";
import clerkAuth from "../middleware/clerkAuth.js";

const router = express.Router();

router.get("/me", clerkAuth, (req, res) => {
  res.json({
    success: true,
    message: "User is authenticated",
    clerkUserId: req.userId,
  });
});

export default router;
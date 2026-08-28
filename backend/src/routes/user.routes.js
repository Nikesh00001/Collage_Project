import express from "express";

import clerkAuth from "../middleware/clerkAuth.js";
import { getProfile,createUser } from "../controllers/user.controller.js";

const router = express.Router();

router.get("/me", clerkAuth, getProfile);
router.post("/", clerkAuth, createUser);

export default router;
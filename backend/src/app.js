import express from "express";
import { clerkMiddleware } from "@clerk/express";

import healthRoutes from "./routes/health.routes.js";
import userRoutes from "./routes/user.routes.js"
import cors from "cors";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.use(clerkMiddleware());

app.use("/api/health", healthRoutes);
app.use("/api/users", userRoutes);

export default app;
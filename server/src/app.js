import * as limiter from "./config/rate-limit.config.js";
import authRoutes from "./modules/auth/auth.router.js";
import userRoutes from "./modules/user/user.router.js";
import messageRoutes from "./modules/message/message.router.js";
import attachMorganWithLogger from "./utils/logger.js";
import path from "path";
import cors from "cors";
import express from "express";
import "dotenv/config";
import helmet from "helmet";
import morgan from "morgan";

const app = express();

//logger
attachMorganWithLogger("auth.log");
attachMorganWithLogger("users.log");

// Middlewares
app.use(cors({ origin: "http://localhost:4200" }));
app.use(express.json());
app.use("/uploads", express.static(path.resolve("./uploads")));
app.use(limiter.generalLimiter);
app.use(helmet());
app.use(morgan());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/message", messageRoutes);

// 404 error middleware handler
app.all("/*dummy", (req, res, next) => {
  return next(new Error("Invalid url or method", { cause: 404 }));
});

// Global error middleware handler
app.use((err, req, res, next) => {
  const status = err.cause || 500;
  console.log({
    message: "Something went wrong",
    error: err.message,
    stack: err.stack,
  });
  return res.status(status).json({
    message: "Something went wrong",
    error: err.message,
    stack: err.stack,
  });
});

export default app;

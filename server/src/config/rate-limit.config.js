import { rateLimit } from "express-rate-limit";

// Rate limiter for the general API
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Maximum 100 requests per IP
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: true, // Return rate limit info in `RateLimit-*` headers
  legacyHeaders: false, // Disable `X-RateLimit-*` headers
});

// Rate limiter for Login/Auth (more strict)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: "Too many login attempts, please try again after 15 minutes.",
  skipSuccessfulRequests: false,
});

// Rate limiter for Registration
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3,
  message:
    "Too many accounts created from this IP, please try again after an hour.",
});

// Rate limiter for sensitive APIs (e.g., password change)
const strictLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3,
  message: "Too many requests, please try again later.",
});

export { generalLimiter, authLimiter, registerLimiter, strictLimiter };

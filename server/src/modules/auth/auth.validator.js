import Joi from "joi";
import * as UserConstants from "../../shared/constants/user.constants.js";

const registerSchema = {
  body: Joi.object({
    firstName: Joi.string()
      .trim()
      .min(3)
      .max(30)
      .pattern(/^[A-Z][a-zA-Z]{1,20}$/)
      .required()
      .messages({
        "string.base": "First name must be text.",
        "string.empty": "First name is required.",
        "string.min": "First name must be at least 2 characters.",
        "string.pattern.base":
          "First name must start with a capital letter and contain only letters.",
      }),
    lastName: Joi.string()
      .trim()
      .min(3)
      .max(30)
      .pattern(/^[A-Z][a-zA-Z]{1,20}$/)
      .required(),
    gender: Joi.string()
      .valid(...Object.values(UserConstants.GENDERS))
      .required(),
    email: Joi.string()
      .email({ tlds: { allow: false } })
      .pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/)
      .required(),
    password: Joi.string()
      .min(8)
      .max(50)
      .pattern(/[A-Z]/, "uppercase letter")
      .pattern(/[a-z]/, "lowercase letter")
      .pattern(/[0-9]/, "digit")
      .pattern(/[@$!%*?&]/, "special character")
      .pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/)
      .required()
      .messages({
        "string.pattern.name": "Password must contain at least one {#name}.",
      }),
    confirmPassword: Joi.string()
      .valid(Joi.ref("password"))
      .required()
      .messages({
        "any.only": "Passwords do not match.",
        "string.empty": "Confirm password is required.",
      }),
    phone: Joi.string()
      .pattern(/^(\+?\d{10,15})$/, "international phone")
      .pattern(/^(002|\+2)?01[0125][0-9]{8}$/)
      .required(),
    age: Joi.number().integer().min(18).max(60).required(),
    role: Joi.string()
      .valid(...Object.values(UserConstants.ROLES))
      .default(UserConstants.ROLES.USER),
  }),
};

const loginSchema = {
  body: Joi.object({
    email: Joi.string()
      .email({ tlds: { allow: false } })
      .pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/)
      .required(),
    password: Joi.string()
      .min(8)
      .max(50)
      .pattern(/[A-Z]/, "uppercase letter")
      .pattern(/[a-z]/, "lowercase letter")
      .pattern(/[0-9]/, "digit")
      .pattern(/[@$!%*?&]/, "special character")
      .pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/)
      .required()
      .messages({
        "string.pattern.name": "Password must contain at least one {#name}.",
      }),
  }),
};

const confirmEmailSchema = {
  query: Joi.object({
    token: Joi.string()
      .pattern(/^[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+$/)
      .required()
      .messages({
        "string.pattern.base": "Invalid token",
        "string.empty": "Token required",
        "any.required": "Invalid token",
      }),
  }),
};

const loginWithGoogleSchema = {
  body: Joi.object({
    idToken: Joi.string().required(),
  }),
};

const refreshAccessTokenSchema = {
  body: Joi.object({
    refreshToken: Joi.string().required(),
  }),
};

const forgetPasswordSchema = {
  body: Joi.object({
    email: Joi.string()
      .email({ tlds: { allow: false } })
      .pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/)
      .required(),
  }),
};
const resetPasswordSchema = {
  body: Joi.object({
    password: Joi.string()
      .min(8)
      .max(50)
      .pattern(/[A-Z]/, "uppercase letter")
      .pattern(/[a-z]/, "lowercase letter")
      .pattern(/[0-9]/, "digit")
      .pattern(/[@$!%*?&]/, "special character")
      .pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/)
      .required()
      .messages({
        "string.pattern.name": "Password must contain at least one {#name}.",
      }),
    confirmPassword: Joi.string()
      .valid(Joi.ref("password"))
      .required()
      .messages({
        "any.only": "Passwords do not match.",
        "string.empty": "Confirm password is required.",
      }),
  }),
  query: Joi.object({
    token: Joi.string()
      .pattern(/^[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+$/)
      .required()
      .messages({
        "string.pattern.base": "Invalid token",
        "string.empty": "Token required",
        "any.required": "Invalid token",
      }),
  }),
};

const logoutSchema = {
  headers: Joi.object({
    authorization: Joi.string().required(),
  }).unknown(true),
};

export {
  registerSchema,
  loginSchema,
  confirmEmailSchema,
  loginWithGoogleSchema,
  refreshAccessTokenSchema,
  forgetPasswordSchema,
  resetPasswordSchema,
  logoutSchema,
};

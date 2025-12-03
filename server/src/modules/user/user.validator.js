import Joi from "joi";
import joiObjectId from "joi-objectid";
import * as UserConstants from "../../shared/constants/user.constants.js";

Joi.objectId = joiObjectId(Joi); // activate objectId

const uploadProfilePictureSchema = {
  file: Joi.object({
    fieldname: Joi.string().required(),
    originalname: Joi.string().required(),
    encoding: Joi.string().required(),
    mimetype: Joi.string()
      .valid("image/jpeg", "image/png", "image/jpg")
      .required(),
    buffer: Joi.binary().optional(),
    destination: Joi.string().optional(),
    filename: Joi.string().optional(),
    path: Joi.string().optional(),
    size: Joi.number()
      .max(2 * 1024 * 1024) // 2MB
      .required(),
  }),
};

const updateProfileSchema = {
  body: Joi.object({
    firstName: Joi.string()
      .trim()
      .min(3)
      .max(30)
      .pattern(/^[A-Z][a-zA-Z]{1,20}$/)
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
      .pattern(/^[A-Z][a-zA-Z]{1,20}$/),
    gender: Joi.string().valid(...Object.values(UserConstants.GENDERS)),
    phone: Joi.string()
      .pattern(/^(\+?\d{10,15})$/, "international phone")
      .pattern(/^(002|\+2)?01[0125][0-9]{8}$/),
    age: Joi.number().integer().min(18).max(60),
  }),
};

const updatePasswordSchema = {
  body: Joi.object({
    oldPassword: Joi.string()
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
    newPassword: Joi.string()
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
      .valid(Joi.ref("newPassword"))
      .required()
      .messages({
        "any.only": "Passwords do not match.",
        "string.empty": "Confirm password is required.",
      }),
  }),
};

const freezeAccountSchema = {
  params: Joi.object({
    id: Joi.objectId().required(),
  }),
};

const restoreAccountSchema = {
  params: Joi.object({
    id: Joi.objectId().required(),
  }),
};

export {
  uploadProfilePictureSchema,
  updateProfileSchema,
  updatePasswordSchema,
  freezeAccountSchema,
  restoreAccountSchema,
};

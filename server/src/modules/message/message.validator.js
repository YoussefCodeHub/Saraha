import Joi from "joi";
import joiObjectId from "joi-objectid";

Joi.objectId = joiObjectId(Joi); // activate objectId

const sendMessageSchema = {
  params: Joi.object({
    receiverId: Joi.objectId().required(),
  }),
  body: Joi.object({
    content: Joi.string().min(3).max(30000),
  }),
  file: Joi.object({
    fieldname: Joi.string().required(),
    originalname: Joi.string().required(),
    encoding: Joi.string().required(),
    mimetype: Joi.string()
      .valid("image/jpeg", "image/png", "image/jpg")
      .required(),
    destination: Joi.string().required(),
    filename: Joi.string().required(),
    path: Joi.string().required(),
    size: Joi.number()
      .max(2 * 1024 * 1024) // 2MB
      .required(),
  }),
};

export { sendMessageSchema };

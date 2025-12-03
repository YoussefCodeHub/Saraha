import createUploader from "../../utils/uploader.js";
import * as messageController from "./message.controller.js";
import * as messageValidator from "./message.validator.js";
import validationMiddleware from "../../middlewares/validation.middleware.js";
import { authentication } from "../../middlewares/auth.middleware.js";
import { Router } from "express";

const messageRouter = Router();
const upload = createUploader({ type: "cloud", folder: "message" });

messageRouter.post(
  "/send-message/:receiverId",
  upload.array("attachments", 3),
  validationMiddleware(messageValidator.sendMessageSchema),
  messageController.sendMessageHandler
);

messageRouter.post(
  "/send-message/:receiverId",
  authentication,
  upload.array("attachments", 3),
  validationMiddleware(messageValidator.sendMessageSchema),
  messageController.sendMessageHandler
);

messageRouter.get(
  "/get-message/:userId",
  authentication,
  messageController.getMessagesHandler
);

export default messageRouter;

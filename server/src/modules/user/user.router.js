import createUploader from "../../utils/uploader.js";
import * as userController from "./user.controller.js";
import * as userValidator from "./user.validator.js";
import validationMiddleware from "../../middlewares/validation.middleware.js";
import { authentication } from "../../middlewares/auth.middleware.js";
import { Router } from "express";

const userRouter = Router();

const upload = createUploader({ type: "cloud", folder: "profile" });

userRouter.get("/profile", authentication, userController.getProfileHandler);

userRouter.put(
  "/profile-picture",
  authentication,
  upload.single("profile-picture"),
  validationMiddleware(userValidator.uploadProfilePictureSchema),
  userController.uploadProfilePictureHandler
);

userRouter.patch(
  "/update-profile",
  authentication,
  validationMiddleware(userValidator.updateProfileSchema),
  userController.updateProfileHandler
);

userRouter.patch(
  "/update-password",
  authentication,
  validationMiddleware(userValidator.updatePasswordSchema),
  userController.updatePasswordHandler
);

userRouter.patch(
  "/freeze-account/:id",
  authentication,
  validationMiddleware(userValidator.freezeAccountSchema),
  userController.freezeAccountHandler
);

userRouter.patch(
  "/restore-account/:id",
  authentication,
  validationMiddleware(userValidator.restoreAccountSchema),
  userController.restoreAccountHandler
);

export default userRouter;

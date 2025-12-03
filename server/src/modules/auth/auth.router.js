import { Router } from "express";
import * as authController from "./auth.controller.js";
import * as authvalidator from ".//auth.validator.js";
import validationMiddleware from "../../middlewares/validation.middleware.js";
import { authentication } from "../../middlewares/auth.middleware.js";
const authRouter = Router();

authRouter.post(
  "/signup",
  validationMiddleware(authvalidator.registerSchema),
  authController.registerHandler
);
authRouter.post(
  "/signin",
  validationMiddleware(authvalidator.loginSchema),
  authController.loginHandler
);

authRouter.get(
  "/confirm-email",
  validationMiddleware(authvalidator.confirmEmailSchema),
  authController.verifyEmailHandler
);

authRouter.post(
  "/google",
  validationMiddleware(authvalidator.loginWithGoogleSchema),
  authController.loginWithGoogleHandler
);
authRouter.post(
  "/refresh-token",
  validationMiddleware(authvalidator.refreshAccessTokenSchema),
  authController.refreshAccessTokenHandler
);

authRouter.post(
  "/forget-password",
  validationMiddleware(authvalidator.forgetPasswordSchema),
  authController.forgetPasswordHandler
);

authRouter.post(
  "/reset-password",
  validationMiddleware(authvalidator.resetPasswordSchema),
  authController.resetPasswordHandler
);

authRouter.post(
  "/signout",
  validationMiddleware(authvalidator.logoutSchema),
  authentication,
  authController.logoutHandler
);

export default authRouter;

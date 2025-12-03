import UserModel from "../../database/models/user.model.js";
import RevokedTokenModel from "../../database/models/revoked-token.model.js";
import * as UserConstants from "../../shared/constants/user.constants.js";
import * as authConstants from "../../shared/constants/auth.constants.js";
import validateTokenFromGoogle from "../../utils/validate-token-from-google.js";
import sendEmail from "../../utils/send-email.js";
import { hash, compare } from "../../utils/hash.js";
import { encrypt } from "../../utils/encryption.js";
import { generateToken, verifyToken } from "../../utils/token.js";
import { randomUUID } from "crypto";
import "dotenv/config";

const registerHandler = async (req, res, next) => {
  let { firstName, lastName, gender, email, password, phone, age, role } =
    req.body;
  if (await UserModel.findOne({ email }))
    return next(new Error("Email already registered", { cause: 409 }));
  password = await hash(password);
  if (phone) phone = encrypt(phone);
  const user = await UserModel.create({
    firstName,
    lastName,
    gender,
    email,
    password,
    phone,
    age,
    role,
    provider: UserConstants.PROVIDERS.SYSTEM,
  });
  const verifyEmailToken = generateToken(
    { id: user._id },
    process.env.JWT_CONFIRM_EMAIL_EXPIRATION
  );
  const verifyEmailLink = `${process.env.BASE_URL}/api/auth/confirm-email?token=${verifyEmailToken}`;
  await sendEmail(
    user.email,
    authConstants.EMAIL.SUBJECT.VERIFY_EMAIL,
    authConstants.EMAIL.BODY.HTML.CONFIRM_EMAIL_TOKEN(verifyEmailLink)
  );
  console.log("Email verification link:", verifyEmailLink);
  return res.status(201).json({
    status: "success",
    data: null,
    message:
      "User registered successfully. Please check your email to verify your account.",
  });
};

const loginHandler = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await UserModel.findOne({ email });
  const isValid =
    email && password && user?.password
      ? await compare(password, user.password)
      : false;
  if (!isValid)
    return next(new Error("Invalid email or password.", { cause: 401 }));
  if (!user.confirmEmail)
    return next(
      new Error(
        "Your email address is not verified. Please verify your email to continue.",
        {
          cause: 403,
        }
      )
    );
  const accessToken = generateToken(
    { id: user._id, jti: randomUUID() },
    process.env.JWT_ACCESS_EXPIRATION
  );
  const refreshToken = generateToken(
    { id: user._id, jti: randomUUID() },
    process.env.JWT_REFRESH_EXPIRATION
  );
  return res.status(200).json({
    status: "success",
    message: "User logged in successfully.",
    data: { accessToken, refreshToken },
  });
};

const verifyEmailHandler = async (req, res) => {
  const decoded = verifyToken(req.query.token);
  const user = await UserModel.findById(decoded.id);
  user.confirmEmail = Date.now();
  await user.save();
  return res.status(200).json({
    status: "success",
    message: "Email verified successfully.",
    data: null,
  });
};

const loginWithGoogleHandler = async (req, res, next) => {
  const payload = await validateTokenFromGoogle(req.body.idToken);
  const fullName = payload.name;
  let user = await UserModel.findOne({ email: payload.email });
  if (!user) {
    await UserModel.create({
      fullName,
      email: payload.email,
      provider: UserConstants.PROVIDERS.GOOGLE,
      confirmEmail: Date.now(),
    });
    user = await UserModel.findOne({ email: payload.email });
  }
  const accessToken = generateToken(
    { id: user._id, jti: randomUUID() },
    process.env.JWT_ACCESS_EXPIRATION
  );
  const refreshToken = generateToken(
    { id: user._id, jti: randomUUID() },
    process.env.JWT_REFRESH_EXPIRATION
  );
  await sendEmail(
    user.email,
    authConstants.EMAIL.SUBJECT.LOGIN_SUCCESS,
    authConstants.EMAIL.BODY.HTML.LOGIN_SUCCESS(fullName)
  );
  return res.status(201).json({
    status: "success",
    data: { accessToken, refreshToken },
    message: "User logged in successfully.",
  });
};

const refreshAccessTokenHandler = async (req, res, next) => {
  const decoded = verifyToken(req.body.refreshToken);
  const user = await UserModel.findById(decoded.id);
  const newAccessToken = generateToken(
    { id: user._id, jti: randomUUID() },
    process.env.JWT_ACCESS_EXPIRATION
  );
  return res.status(200).json({
    status: "success",
    message: "Access token refreshed successfully.",
    data: { newAccessToken },
  });
};

const forgetPasswordHandler = async (req, res, next) => {
  const { email, newPassword } = req.body;
  const user = await UserModel.findOne({ email });
  if (!user) return next(new Error("Email not found", { cause: 404 }));
  const resetPasswordToken = generateToken(
    { id: user._id },
    process.env.JWT_RESET_PASSWORD_EXPIRATION
  );
  const resetPasswordLink = `${process.env.BASE_URL}/api/auth/reset-password?token=${resetPasswordToken}`;
  await sendEmail(
    user.email,
    authConstants.EMAIL.SUBJECT.RESET_PASSWORD,
    authConstants.EMAIL.BODY.HTML.RESET_PASSWORD(resetPasswordLink)
  );
  return res.status(200).json({
    status: "success",
    message: "Please check your email to reset your password.",
    data: null,
  });
};

const resetPasswordHandler = async (req, res, next) => {
  const decoded = verifyToken(req.query.token);
  const user = await UserModel.findById(decoded.id);
  user.password = await hash(req.body.password);
  await user.save();
  return res.status(200).json({
    status: "success",
    message: "Password has been reseted successfully",
    data: null,
  });
};

const logoutHandler = async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  const decoded = verifyToken(token);
  await RevokedTokenModel.create({
    jti: decoded.jti,
    userId: decoded.id,
    expiresAt: new Date(decoded.exp * 1000),
  });
  return res.status(200).json({
    status: "success",
    message: "User logged out successfully.",
    data: null,
  });
};
export {
  registerHandler,
  loginHandler,
  verifyEmailHandler,
  loginWithGoogleHandler,
  refreshAccessTokenHandler,
  forgetPasswordHandler,
  resetPasswordHandler,
  logoutHandler,
};

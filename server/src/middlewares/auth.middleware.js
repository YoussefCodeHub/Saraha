import UserModel from "../database/models/user.model.js";
import RevokedTokenModel from "../database/models/revoked-token.model.js";
import { verifyToken } from "../utils/token.js";

const authentication = async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  if (!token) return next(new Error("Unauthorized access", { cause: 401 }));
  const decoded = verifyToken(token);
  if (await RevokedTokenModel.findOne({ jti: decoded.jti }))
    return next(new Error("Unauthorized access", { cause: 401 }));
  const user = await UserModel.findById(decoded.id);
  if (!user) return next(new Error("User not found.", { cause: 404 }));
  req.user = user;
  next();
};

const authorization = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return next(new Error("Forbidden", { cause: 403 }));
    next();
  };
};

export { authentication, authorization };

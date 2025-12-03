import jwt from "jsonwebtoken";
import "dotenv/config";

const generateToken = (payload, expiresIn) =>
  jwt.sign(payload, process.env.JWT_TOKEN_SECRET_KEY, {
    expiresIn,
    issuer: "Saraha-App",
    subject: "Authentication",
  });

const verifyToken = (token) =>
  jwt.verify(token, process.env.JWT_TOKEN_SECRET_KEY);

export { generateToken, verifyToken };

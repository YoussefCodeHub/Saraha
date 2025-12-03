import { OAuth2Client } from "google-auth-library";
import "dotenv/config";

const validateTokenFromGoogle = async (token) => {
  const client = new OAuth2Client();
  const ticket = await client.verifyIdToken({
    idToken: token,
    audience: process.env.GOOGLE_CLIENT_ID,
  });
  return ticket.getPayload();
};

export default validateTokenFromGoogle;

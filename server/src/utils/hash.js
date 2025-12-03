import bcrypt from "bcrypt";
import "dotenv/config";

const salt = Number(process.env.BCRYPT_SALT_ROUNDS);

const hash = async (password) => await bcrypt.hash(password, salt);

const compare = async (password, hashedPassword) =>
  await bcrypt.compare(password, hashedPassword);

export { hash, compare };

import CryptoJS from "crypto-js";
import "dotenv/config";

const secretKey = process.env.CRYPTO_SECRET_KEY;

const encrypt = (phone) => CryptoJS.AES.encrypt(phone, secretKey).toString();

const decrypt = (encrypted) =>
  CryptoJS.AES.decrypt(encrypted, secretKey).toString(CryptoJS.enc.Utf8);

export { encrypt, decrypt };

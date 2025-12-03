import cloudinaryConfig from "../config/cloudinary.config.js";
import streamifier from "streamifier";

const cloudinary = cloudinaryConfig();

const uploadBufferToCloudinary = async (buffer, folder = "profile") => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder },
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
};

export default uploadBufferToCloudinary;

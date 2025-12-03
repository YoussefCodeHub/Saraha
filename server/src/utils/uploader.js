import path from "path";
import fs from "fs";
import multer from "multer";
import uploadConfig from "../config/uploader.config.js";

// File filter
const fileFilter = (req, file, cb) => {
  if (!uploadConfig.allowedFiles.includes(file.mimetype))
    return cb(new Error("Invalid image format. Allowed: jpg, jpeg, png"));
  cb(null, true);
};

// Local Storage
const createLocalStorage = (folder) => {
  const uploadPath = path.join(
    process.cwd(),
    uploadConfig.local.uploadRoot,
    folder
  );

  if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });

  return multer.diskStorage({
    destination: uploadPath,
    filename: (req, file, cb) => {
      const uniqueName = `${Date.now()}-${Math.round(
        Math.random() * 1e9
      )}${path.extname(file.originalname)}`;
      cb(null, uniqueName);
    },
  });
};

// Cloud Storage
const createCloudStorage = () => multer.memoryStorage();

//  Main Uploader
const uploader = ({ type = "local", folder = "general" } = {}) => {
  const storage =
    type === "cloud" ? createCloudStorage() : createLocalStorage(folder);

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: uploadConfig.maxSize },
  });
};

export default uploader;

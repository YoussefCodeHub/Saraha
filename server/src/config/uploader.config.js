const uploadConfig = {
  allowedFiles: ["image/jpeg", "image/png"],

  maxSize: 2 * 1024 * 1024, // 2MB

  local: {
    uploadRoot: "uploads",
  },

  cloud: {
    folder: "uploads",
  },
};

export default uploadConfig;

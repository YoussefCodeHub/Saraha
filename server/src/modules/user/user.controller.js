import UserModel from "../../database/models/user.model.js";
import { encrypt, decrypt } from "../../utils/encryption.js";
import { hash, compare } from "../../utils/hash.js";
import cloudinaryConfig from "../../config/cloudinary.config.js";
import uploadBufferToCloudinary from "../../utils/cloudinary-async-wrraper.js";
import path from "path";
import fs from "fs";

const cloudinary = cloudinaryConfig();

const getProfileHandler = async (req, res, next) => {
  const userProfile = await UserModel.findById(req.user.id).populate({
    path: "messages",
    populate: [
      {
        path: "senderId",
        select: "firstName lastName email _id",
      },
      {
        path: "receiverId",
        select: "firstName lastName email _id",
      },
    ],
  });
  if (!userProfile) return next(new Error("User not found."), { cause: 404 });
  if (userProfile.phone) userProfile.phone = decrypt(userProfile.phone);
  return res.status(200).json({
    status: "success",
    message: "Profile has been fetched successfully",
    data: { userProfile },
  });
};

const uploadProfilePictureHandler = async (req, res, next) => {
  const userId = req.user.id;
  const file = req.file;
  if (!file) return next(new Error("No file uploaded.", { cause: 400 }));
  const user = await UserModel.findById(userId);
  if (!user) return next(new Error("User not found.", { cause: 404 }));
  let profilePicture; // to return in response
  if (file.path) {
    // Delete old picture if exists
    if (user.profilePicture) {
      const oldPath = path.join(
        process.cwd(),
        `uploads/profile/${user.profilePicture}`
      );
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    // Save new picture
    user.profilePicture = file.path;
    await user.save();
    profilePicture = file.path;
  } else {
    if (user.profilePicturePublicId)
      await cloudinary.uploader.destroy(user.profilePicturePublicId);
    const result = await uploadBufferToCloudinary(req.file.buffer, "profile");
    user.profilePicture = result.secure_url;
    user.profilePicturePublicId = result.public_id;
    profilePicture = result.secure_url;
    await user.save();
  }

  return res.json({
    status: "success",
    message: "Profile picture updated successfully",
    data: { profilePicture },
  });
};

const updateProfileHandler = async (req, res, next) => {
  if (req.phone) req.phone = encrypt(req.phone);
  const userProfile = await UserModel.findByIdAndUpdate(req.user.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!userProfile) return next(new Error("User not found."), { cause: 404 });
  if (userProfile.phone) userProfile.phone = encrypt(userProfile.phone);
  return res.status(200).json({
    status: "success",
    message: "Profile has been updated successfully",
    data: { userProfile },
  });
};

const updatePasswordHandler = async (req, res, next) => {
  let { oldPassword, newPassword } = req.body;
  const isValid = await compare(oldPassword, req.user.password);
  if (!isValid)
    return next(new Error("Old password is not correct."), { cause: 401 });
  newPassword = hash(newPassword);
  await UserModel.findByIdAndUpdate(
    req.user.id,
    { passowrd: newPassword },
    {
      new: true,
      runValidators: true,
    }
  );
  return res.status(200).json({
    status: "success",
    message: "Password has been updated successfully",
    data: null,
  });
};

const freezeAccountHandler = async (req, res, next) => {
  const targetUserId = req.params.id;
  const requesterId = req.user.id;
  const requesterRole = req.user.role;

  if (requesterRole === "user" && requesterId !== targetUserId)
    return next(
      new Error("Users can only freeze their own account.", { cause: 403 })
    );

  const user = await UserModel.findByIdAndUpdate(
    targetUserId,
    {
      deletedAt: new Date(),
      deletedBy: requesterId,
    },
    { new: true }
  );

  if (!user) return next(new Error("User not found.", { cause: 404 }));

  return res.status(200).json({
    status: "success",
    message: "Account has been frozen successfully.",
    data: null,
  });
};
const restoreAccountHandler = async (req, res, next) => {
  const targetUserId = req.params.id;
  const requesterId = req.user.id;
  const requesterRole = req.user.role;

  if (requesterRole === "user" && requesterId !== targetUserId)
    return next(
      new Error("Users can only restore their own account.", { cause: 403 })
    );

  const targetUser = await UserModel.findById(targetUserId);
  if (!targetUser) return next(new Error("User not found.", { cause: 404 }));

  if (!targetUser.deletedAt)
    return next(new Error("Account is already active.", { cause: 400 }));

  await UserModel.findByIdAndUpdate(
    targetUserId,
    {
      deletedAt: null,
      deletedBy: null,
      restoredAt: new Date(),
      restoredBy: requesterId,
    },
    { new: true }
  );

  return res.status(200).json({
    status: "success",
    message: "Account has been restored successfully.",
    data: null,
  });
};

export {
  getProfileHandler,
  uploadProfilePictureHandler,
  updateProfileHandler,
  updatePasswordHandler,
  freezeAccountHandler,
  restoreAccountHandler,
};

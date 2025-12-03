import { mongoose, Schema } from "mongoose";
import * as UserConstants from "../../shared/constants/user.constants.js";

const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: function () {
        return this.provider == UserConstants.PROVIDERS.SYSTEM ? true : false;
      },
      trim: true,
    },
    lastName: {
      type: String,
      required: function () {
        return this.provider == UserConstants.PROVIDERS.SYSTEM ? true : false;
      },
      trim: true,
    },
    fullName: {
      type: String,
      required: function () {
        return this.provider == UserConstants.PROVIDERS.SYSTEM ? false : true;
      },
    },
    gender: { type: String, enum: Object.values(UserConstants.GENDERS) },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: {
      type: String,
      required: function () {
        return this.provider == UserConstants.PROVIDERS.SYSTEM ? true : false;
      },
    },
    phone: { type: String, unique: true },
    age: { type: Number, min: 18, max: 60 },
    role: {
      type: String,
      enum: Object.values(UserConstants.ROLES),
      default: UserConstants.ROLES.USER,
    },
    provider: { type: String, enum: Object.values(UserConstants.PROVIDERS) },
    confirmEmail: Date,
    profilePicture: String,
    profilePicturePublicId: String,
    deletedAt: Date,
    deletedBy: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    restoredAt: Date,
    restoredBy: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

userSchema.virtual("messages", {
  ref: "Message",
  localField: "_id",
  foreignField: "receiverId",
});

const UserModel = mongoose.model("User", userSchema);

export default UserModel;

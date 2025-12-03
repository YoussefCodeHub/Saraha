import { mongoose, Schema } from "mongoose";

const RevokedTokenSchema = new Schema(
  {
    jti: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true }
);

const RevokedTokenModel = mongoose.model("RevokedToken", RevokedTokenSchema);

export default RevokedTokenModel;

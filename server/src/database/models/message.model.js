import { mongoose, Schema } from "mongoose";

const messageSchema = new Schema(
  {
    content: {
      type: String,
      minlength: 2,
      maxlength: 20000,
      required: function () {
        return this.attachments?.length ? true : false;
      },
    },
    attachments: [
      {
        secure_url: String,
        public_id: String,
      },
    ],
    receiverId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
  },
  { timestamps: true }
);

const MessageModel = mongoose.model("Message", messageSchema);

export default MessageModel;

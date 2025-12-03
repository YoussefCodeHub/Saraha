import Message from "../../database/models/message.model.js";
import User from "../../database/models/user.model.js";
import uploadBufferToCloudinary from "../../utils/cloudinary-async-wrraper.js";

const sendMessageHandler = async (req, res, next) => {
  const { receiverId } = req.params;
  const receiver = await User.findById(receiverId);
  if (!receiver) return next(new Error("Receiver not found", { cause: 404 }));

  const attachments = [];

  if (req.files && req.files.length > 0) {
    for (const file of req.files) {
      if (file.path)
        attachments.push({ secure_url: file.path, public_id: null });
      else {
        const result = await uploadBufferToCloudinary(file.buffer, "messages");
        attachments.push({
          secure_url: result.secure_url,
          public_id: result.public_id,
        });
      }
    }
  }

  const message = await Message.create({
    content: req.body.content,
    receiverId,
    senderId: req.user?._id,
    attachments,
  });

  res.status(201).json({
    status: "success",
    message: "message has been sent successfully",
    data: message,
  });
};

const getMessagesHandler = async (req, res, next) => {
  const { userId } = req.params;

  const user = await User.findById(userId);
  if (!user) return next(new Error("User not found", { cause: 404 }));

  const messages = await Message.find({
    $or: [{ senderId: userId }, { receiverId: userId }],
  })
    .populate([
      {
        path: "senderId",
        select: "email firstName lastName _id",
      },
      {
        path: "receiverId",
        select: "email firstName lastName _id",
      },
    ])
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: "success",
    message: "message has been fetched successfully",
    data: { count: messages.length, messages },
  });
};
export { sendMessageHandler, getMessagesHandler };

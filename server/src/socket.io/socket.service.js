import myDate from "../utils/date.util.js";
import pool from "../database/pool.js";
import {
  amIBlockedHelper,
  getChatParticipantIdHelper,
  haveIBlockedHelper,
} from "./socket.helper.js";
import { getUserById } from "../helpers/users.helper.js";
import {
  deleteImageService,
  uploadImageService,
} from "../utils/uploadImages.util.js";
import { verifyUserInChat } from "../helpers/groups.helper.js";

export const setUserOnline = (socket, onlineUsers) => {
  if (!socket.userID) {
    socket.disconnect(true);
    return;
  }

  const sockets = onlineUsers.get(socket.userID) || new Set();
  sockets.add(socket.id);
  onlineUsers.set(socket.userID, sockets);
};

export const setUserOffline = (socket, onlineUsers) => {
  if (!socket.userID) return;

  const sockets = onlineUsers.get(socket.userID);
  if (!sockets) return;

  sockets.delete(socket.id);

  if (sockets.size === 0) {
    onlineUsers.delete(socket.userID);
  }
};

export const createMessageService = async (userID, data) => {
  if (data.type === "users") {
    // verifying if the user has blocked the user the message has been sent to
    const haveIBlocked = await haveIBlockedHelper(userID, data.chatId);
    if (haveIBlocked) {
      throw new Error("You have blocked this user");
    }

    // verifying if the user has been blocked by the user the message has been sent to
    const amIBlocked = await amIBlockedHelper(userID, data.chatId);
    if (amIBlocked) {
      throw new Error("You are blocked by this user");
    }

    // verifying if the user belongs to the private chat
    const chatParticipant = await getChatParticipantIdHelper(
      userID,
      data.chatId,
    );
    if (!chatParticipant) {
      throw new Error("You are not allowed to send message");
    }
  } else if (data.type == "group") {
    // verifying if the user belongs to the group chat
    const isUserAllowed = await verifyUserInChat(userID, data.chatId);
    if (!isUserAllowed) throw new Error("You are not allowed to send message");
  }

  const user = await getUserById(userID);

  let message;
  let uploadedMedia;

  try {
    if (data.hasFile) {
      const fileBuffer = Buffer.from(data.file);

      // Validate file size (10 MB)
      if (fileBuffer.length > 10 * 1024 * 1024) {
        throw new Error("File size exceeds the 10 MB limit");
      }

      // Determine media type
      const mediaType = data.mimeType?.startsWith("video/")
        ? "video"
        : data.mimeType?.startsWith("image/")
          ? "image"
          : null;

      if (!mediaType) {
        throw new Error("Unsupported media type");
      }

      // Upload media to Cloudinary
      uploadedMedia = await uploadImageService(fileBuffer, mediaType);

      // Save message in database
      const { rows } = await pool.query(
        `
          INSERT INTO messages (
            chat_id,
            sender_id,
            content,
            media_type,
            media_url,
            media_public_id
          )
          VALUES ($1, $2, $3, $4, $5, $6)
          RETURNING *
        `,
        [
          data.chatId,
          userID,
          data.message,
          mediaType,
          uploadedMedia.url,
          uploadedMedia.public_id,
        ],
      );

      message = rows[0];
    } else {
      const { rows } = await pool.query(
        `
          INSERT INTO messages (
            chat_id,
            sender_id,
            content
          )
          VALUES ($1, $2, $3)
          RETURNING *
        `,
        [data.chatId, userID, data.message],
      );

      message = rows[0];
    }
  } catch (error) {
    // Delete uploaded media if database insertion fails
    if (uploadedMedia?.public_id) {
      try {
        await deleteImageService(uploadedMedia.public_id);
      } catch (deleteError) {
        console.error("Failed to delete uploaded media:", deleteError);
      }
    }

    throw error;
  }

  return {
    id: message.id,
    chat_id: message.chat_id,
    username: user.username,
    avatar: user.avatar,
    message_type: message.message_type,
    sender_id: message.sender_id,
    content: message.content,
    media_type: message.media_type,
    media_url: message.media_url,
    created_at: message.created_at,
    date: myDate(message.created_at),
    deleted_at: message.deleted_at,
  };
};

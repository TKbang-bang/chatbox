import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

import myDate from "../utils/date.util.js";
import pool from "../database/pool.js";
import {
  amIBlockedHelper,
  getChatParticipantIdHelper,
  haveIBlockedHelper,
} from "./socket.helper.js";
import { getUserById } from "../helpers/users.helper.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const setUserOnline = (socket, onlineUsers) => {
  if (!socket.userID) return socket.disconnect(true);

  const userSocket = onlineUsers.get(socket.userID) || new Set();
  userSocket.add(socket.id);
  onlineUsers.set(socket.userID, userSocket);
};

export const createMessageService = async (userID, data) => {
  if (data.type == "users") {
    const haveIBlocked = await haveIBlockedHelper(userID, data.chatId);
    if (haveIBlocked) throw new Error("You have blocked this user");

    const amIBlocked = await amIBlockedHelper(userID, data.chatId);
    if (amIBlocked) throw new Error("You are blocked by this user");

    const chatParticipant = await getChatParticipantIdHelper(
      userID,
      data.chatId,
    );
    if (!chatParticipant)
      throw new Error("You are not allowed to send message");
  }

  const insertMessage = async () => {
    if (data.hasFile) {
      const fileName = `${Date.now()}-${data.fileName}`;

      try {
        const filePath = path.join(
          __dirname,
          "../../public/uploads/images/",
          fileName,
        );

        await fs.writeFile(filePath, data.file);

        // message
        const { rows } = await pool.query(
          `
          INSERT INTO messages (
            chat_id,
            sender_id,
            content,
            media_type,
            media_url)
          VALUES ($1, $2, $3, $4, $5)
          RETURNING *
        `,
          [data.chatId, userID, data.message, "image", fileName],
        );

        return rows[0];
      } catch (error) {
        await fs.unlink(
          path.join(__dirname, "../../public/uploads/images/", fileName),
        );
        throw new Error("Unable to create message");
      }
    } else {
      try {
        // message
        const { rows } = await pool.query(
          `
          INSERT INTO messages (
            chat_id,
            sender_id,
            content
          ) VALUES ($1, $2, $3)
          RETURNING *
        `,
          [data.chatId, userID, data.message],
        );

        return rows[0];
      } catch (error) {
        console.log(error);
        throw new Error("Unable to create message");
      }
    }
  };

  // getting user
  const user = await getUserById(userID);

  const message = await insertMessage();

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

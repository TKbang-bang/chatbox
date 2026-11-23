import { getChatParticipantsHelper } from "./socket.helper.js";
import { createMessageService } from "./socket.service.js";

export const clientMessageController = async (
  io,
  socket,
  onlineUsers,
  data,
) => {
  try {
    const { userID } = socket;

    const message = await createMessageService(userID, data);

    const userInMyChat = await getChatParticipantsHelper(userID, data.chatId);

    // send message to client
    socket.emit("server_message", { ...message, is_me: true });

    // send message to everyone else
    for (const user of userInMyChat) {
      if (user.user_id === socket.userID) continue;

      const sockets = onlineUsers.get(user.user_id);
      if (!sockets) continue;

      for (const socketId of sockets) {
        io.to(socketId).emit("server_message", { ...message, is_me: false });
      }
    }
  } catch (error) {
    // console.log(error);

    return socket.emit("server_error", { message: error.message });
  }
};

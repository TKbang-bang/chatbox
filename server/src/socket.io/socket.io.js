import { Server } from "socket.io";

import { ioAuth } from "./socket.auth.js";
import { setUserOffline, setUserOnline } from "./socket.service.js";
import { clientMessageController } from "./socket.controller.js";

const ioConnection = (server) => {
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL,
      credentials: true,
      methods: ["GET", "POST"],
    },
  });

  // auth
  io.use(ioAuth);

  const onlineUsers = new Map();

  io.on("connection", (socket) => {
    setUserOnline(socket, onlineUsers);

    socket.on("client_message", (data) =>
      clientMessageController(io, socket, onlineUsers, data),
    );

    socket.on("logout", () => setUserOffline(socket, onlineUsers));
    socket.on("disconnect", () => setUserOffline(socket, onlineUsers));
  });
};

export default ioConnection;

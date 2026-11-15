import { Server } from "socket.io";

import { ioAuth } from "./socket.auth.js";
import { setUserOnline } from "./socket.service.js";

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
  });
};

export default ioConnection;

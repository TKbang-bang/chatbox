import { Server } from "socket.io";

import { ioAuth } from "./socket.auth.js";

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

  io.on("connection", (socket) => {
    console.log(`user connected ${socket.id}, with id: ${socket.userID}`);
  });
};

export default ioConnection;

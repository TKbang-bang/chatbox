import { Server } from "socket.io";

const ioConnection = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
      credentials: true,
      methods: ["GET", "POST"],
    },
  });
};

export default ioConnection;

import "dotenv/config";
import http from "http";

import app from "./app.js";
import ioConnection from "./socket.io/socket.io.js";

const server = http.createServer(app);

ioConnection(server);

server.listen(process.env.PORT, () =>
  console.log(`server on port: ${process.env.PORT}`),
);

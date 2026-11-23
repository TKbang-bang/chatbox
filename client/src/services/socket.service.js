import io from "socket.io-client";
import { toast } from "sonner";

import { verifySession } from "./auth.service";
import { getAccessToken } from "./tokens.service";

const socketService = async () => {
  let socket = null;
  let token = null;

  try {
    // getting token
    token = getAccessToken();
    if (!token) {
      // sign user in
      const res = await verifySession();
      if (!res.success) throw new Error("User unauthorized");

      token = getAccessToken();
    }

    // connect socket
    socket = io(import.meta.env.VITE_SERVER_URL, {
      withCredentials: true,
      auth: { token },
    });

    socket.on("connect_error", async (error) => {
      if (error.data.code === "TOKEN_EXPIRED") {
        const response = await verifySession();
        if (!response.success) throw new Error("User unauthorized");

        token = getAccessToken();

        socket.auth = { token };
        socket.connect();
      }
    });

    socket.on("server_error", (error) => toast.error(error.message));

    return socket;
  } catch (error) {
    if (error.message.startsWith("User unauthorized")) {
      toast.error("Your are not authorized");
      window.location = "/signin";
      return;
    }

    toast.error("Unexpected error");
    window.location = "/signin";
    return;
  }
};

export default socketService;

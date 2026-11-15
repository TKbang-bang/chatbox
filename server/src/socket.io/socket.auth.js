import jwt from "jsonwebtoken";
import { getUserById } from "../helpers/users.helper.js";

export const ioAuth = async (socket, next) => {
  try {
    // Getting token
    const token = socket.handshake.auth?.token;

    if (!token) {
      const error = new Error("Token not provided");
      error.data = { code: "TOKEN_MISSING" };
      return next(error);
    }

    // Verifying token
    const { userID } = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    if (!userID) {
      const error = new Error("Invalid token payload");
      error.data = { code: "INVALID_TOKEN" };
      return next(error);
    }

    // Getting user
    const user = await getUserById(userID);

    if (!user) {
      const error = new Error("User not found");
      error.data = { code: "USER_NOT_FOUND" };
      return next(error);
    }

    socket.userID = userID;

    return next();
  } catch (error) {
    console.error("Socket authentication error:", error);

    if (error.name === "TokenExpiredError") {
      const authError = new Error("Access token expired");
      authError.data = { code: "TOKEN_EXPIRED" };
      return next(authError);
    }

    if (error.name === "JsonWebTokenError") {
      const authError = new Error("Invalid access token");
      authError.data = { code: "INVALID_TOKEN" };
      return next(authError);
    }

    return next(new Error("Authentication failed"));
  }
};

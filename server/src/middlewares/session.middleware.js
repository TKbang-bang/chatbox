import jwt from "jsonwebtoken";

import { getUserById } from "../helpers/users.helper.js";
import ServerError from "./server.error.js";
import { tokensValidation } from "../utils/token.utils.js";
import { cookieOptions } from "../utils/cookies.utils.js";

const sessionMiddleware = async (req, res, next) => {
  try {
    // getting access and refresh tokens from request headers and cookies
    const accessToken = req.headers.authorization?.split(" ")[1];
    const refreshToken = req.cookies.refreshToken;

    if ((!accessToken || accessToken == "null") && !refreshToken)
      throw new ServerError("Unauthorized", 401);

    const areTokenValid = tokensValidation(accessToken, refreshToken);
    if (!areTokenValid.success) throw new ServerError("Unauthorized", 401);

    // verifying if the user is in db
    const userById = await getUserById(areTokenValid.userID);
    if (!userById) throw new ServerError("Unauthorized", 401);

    if (areTokenValid.level == "a") {
      req.userID = areTokenValid.userID;

      return next();
    } else if (areTokenValid.level == "b") {
      req.userID = areTokenValid.userID;

      console.log({
        newAccessToken: areTokenValid.tokens.newAccessToken,
        newRefreshToken: areTokenValid.tokens.newRefreshToken,
      });

      // set new tokens in response
      res.cookie(
        "refreshToken",
        areTokenValid.tokens.newRefreshToken,
        cookieOptions,
      );
      res.setHeader("access-token", `${areTokenValid.tokens.newAccessToken}`);

      return next();
    }
  } catch (error) {
    next(error);
  }
};

export default sessionMiddleware;

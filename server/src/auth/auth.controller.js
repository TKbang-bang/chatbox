import { signupService } from "./auth.service.js";
import { createAccessToken, createRefreshToken } from "../utils/token.utils.js";
import { sendingCookies } from "../utils/cookies.utils.js";

export const signupController = async (req, res, next) => {
  try {
    const { firstname, lastname, username, email, password } = req.body;

    // creating user and getting user id
    const userId = await signupService(
      firstname,
      lastname,
      username,
      email,
      password,
    );

    // creating tokens with user id
    const accessToken = createAccessToken(userId);
    const refreshToken = createRefreshToken(userId);

    // sendig tokens to client
    return sendingCookies(res, accessToken, refreshToken, "Signup successfuly");
  } catch (error) {
    console.log(error);

    next(error);
  }
};

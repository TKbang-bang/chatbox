import { signinService, signupService } from "./auth.service.js";
import { createAccessToken, createRefreshToken } from "../utils/token.utils.js";
import { clearCookieOptions, sendingCookies } from "../utils/cookies.utils.js";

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
    return sendingCookies(
      res,
      accessToken,
      refreshToken,
      "Signed up successfuly",
    );
  } catch (error) {
    console.log(error);

    next(error);
  }
};

export const signinController = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const userId = await signinService(email, password);

    // creating tokens with user id
    const accessToken = createAccessToken(userId);
    const refreshToken = createRefreshToken(userId);

    // sendig tokens to client
    return sendingCookies(
      res,
      accessToken,
      refreshToken,
      "Signed in successfuly",
    );
  } catch (error) {
    next(error);
  }
};

export const isUserLoggedController = (req, res, next) => {
  res.status(204).end();
};

export const logoutController = (req, res, next) => {
  req.userID = null;
  res.clearCookie("access-token");
  res.clearCookie("refreshToken", clearCookieOptions);
  res.status(204).end();
};

import {
  emailValidation,
  nameValidation,
  passwordValidation,
  usernameValidation,
} from "./auth.validation.js";

export const signupMiddleware = (req, res, next) => {
  try {
    const { firstname, lastname, username, email, password } = req.body;

    nameValidation(firstname, "firstname");
    nameValidation(lastname, "lastname");
    const usernameV = usernameValidation(username);
    const emailV = emailValidation(email);
    const passwordV = passwordValidation(password);

    req.body = {
      firstname,
      lastname,
      ...usernameV,
      ...emailV,
      ...passwordV,
    };

    next();
  } catch (error) {
    next(error);
  }
};

export const signinMiddleware = (req, res, next) => {
  try {
    const { email, password } = req.body;

    const emailV = emailValidation(email);
    const passwordV = passwordValidation(password);

    req.body = {
      ...emailV,
      ...passwordV,
    };

    next();
  } catch (error) {
    next(error);
  }
};

export const isUserLogged = (req, res, next) => {
  res.status(204).end();
};

export const logoutController = (req, res, next) => {
  req.userID = null;
  res.clearCookie("access-token");
  res.clearCookie("refreshToken");
  res.status(204).end();
};

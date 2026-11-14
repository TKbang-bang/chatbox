import ServerError from "../middlewares/server.error.js";

export const nameValidation = (name, field) => {
  if (!name) throw new ServerError(`${field} should not be empty`, 400);
  if (typeof name != "string")
    throw new ServerError(`${field} should be a string`, 400);
  if (name.length < 3 || name.length > 20)
    throw new ServerError(
      `${field} should be between 3 and 20 characters`,
      400,
    );
};

export const usernameValidation = (username) => {
  if (!username) throw new ServerError(`Username should not be empty`, 400);
  if (typeof username != "string")
    throw new ServerError(`Username should be a string`, 400);
  if (username.length < 3 || username.length > 20)
    throw new ServerError(
      `Username should be between 3 and 20 characters`,
      400,
    );

  return { username: username.trim().toLocaleLowerCase() };
};

export const emailValidation = (email) => {
  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

  if (!email) throw new ServerError("Email is required", 400);
  if (typeof email !== "string")
    throw new ServerError("email should be a string", 400);

  const normalizedEmail = email.trim().toLowerCase();

  if (normalizedEmail.length > 254 || !emailRegex.test(normalizedEmail))
    throw new ServerError("Invalid email", 400);

  return { email: email.trim().toLocaleLowerCase() };
};

export const passwordValidation = (password) => {
  if (!password) throw new ServerError("Password is required", 400);
  password = password.toString();
  if (password.length < 8 || password.length > 20)
    throw new ServerError(
      "Password should be between 8 and 20 characters",
      400,
    );

  return { password };
};

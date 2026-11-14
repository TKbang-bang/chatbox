import bcrypt from "bcrypt";

import { getUserByEmail, getUserByUsername } from "../helpers/users.helper.js";
import ServerError from "../middlewares/server.error.js";
import pool from "../configs/db/pool.js";

export const signupService = async (
  firstname,
  lastname,
  username,
  email,
  password,
) => {
  // verify if the email is already in use
  const userByEmail = await getUserByEmail(email);
  if (userByEmail) throw new ServerError("Email already in use", 409);

  // verify if the username is already in use
  const userByUsername = await getUserByUsername(username);
  if (userByUsername) throw new ServerError("Username already in use", 409);

  // hashing password
  const hashedPassword = await bcrypt.hash(password, 10);

  // insert user in db
  const { rows } = await pool.query(
    `INSERT INTO users (firstname, lastname, username, email, password) VALUES ($1, $2, $3, $4, $5) RETURNING id`,
    [firstname, lastname, username, email, hashedPassword],
  );

  return rows[0].id;
};

export const signinService = async (email, password) => {
  // verify if email is in db
  const userByEmail = await getUserByEmail(email);
  if (!userByEmail)
    throw new ServerError("Password or email may be incorrect", 409);

  // verify if the password is correct
  const isPasswordCorrect = await bcrypt.compare(
    password,
    userByEmail.password,
  );
  if (!isPasswordCorrect)
    throw new ServerError("Password or email may be incorrect", 409);

  return userByEmail.id;
};

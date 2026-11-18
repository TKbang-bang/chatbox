import pool from "../database/pool.js";

export const getUserByEmail = async (email) => {
  const { rows } = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);

  return rows[0];
};

export const getUserByUsername = async (username) => {
  const { rows } = await pool.query(`SELECT * FROM users WHERE username = $1`, [
    username,
  ]);

  return rows[0];
};

export const getUserById = async (id) => {
  const { rows } = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);

  return rows[0];
};

export const sendUserRequest = async (userID, id) => {
  await pool.query(
    "INSERT INTO users_requests (sender_user_id, to_user_id) VALUES ($1, $2)",
    [userID, id],
  );
};

export const cancelUserRequest = async (userID, id) => {
  await pool.query(
    "DELETE FROM users_requests WHERE sender_user_id = $1 AND to_user_id = $2",
    [userID, id],
  );
};

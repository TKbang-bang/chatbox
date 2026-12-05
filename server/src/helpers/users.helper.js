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

export const getUsersRequests = async (userID, page, limit) => {
  const { rows } = await pool.query(
    `
      WITH my_users_requests AS (
        SELECT
          u.id,
          u.firstname,
          u.lastname,
          u.username,
          u.avatar
        FROM users u
        JOIN users_requests ur
        ON ur.sender_user_id = u.id AND to_user_id = $1
        ORDER BY ur.sent_at DESC
      ),
      paginated_data AS (
        SELECT * FROM my_users_requests
        LIMIT $2 OFFSET $3
      )

      SELECT
        COALESCE(
          (SELECT json_agg(pd) FROM paginated_data pd),
          '[]'::JSON
        ) AS data,

        (
          SELECT COUNT(*)::INTEGER
          FROM my_users_requests
        ) AS total
    `,
    [userID, limit, (page - 1) * limit],
  );

  const { data, total } = rows[0];

  return { data, total };
};

export const declineUserRequests = async (userID, id) => {
  await pool.query(
    `DELETE FROM users_requests WHERE sender_user_id = $1 AND to_user_id = $2`,
    [id, userID],
  );
};

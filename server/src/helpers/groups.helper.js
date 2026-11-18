import pool from "../database/pool.js";

export const getGroupById = async (groupId) => {
  const { rows } = await pool.query("SELECT * FROM groups WHERE id = $1", [
    groupId,
  ]);

  return rows[0];
};

export const sendGroupRequest = async (userID, id) => {
  await pool.query(
    "INSERT INTO groups_requests (sender_user_id, to_group_id) VALUES ($1, $2)",
    [userID, id],
  );
};

export const cancelGroupRequest = async (userID, id) => {
  await pool.query(
    "DELETE FROM groups_requests WHERE sender_user_id = $1 AND to_group_id = $2",
    [userID, id],
  );
};

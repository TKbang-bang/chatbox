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

export const getGroupsRequests = async (userID, page, limit) => {
  const { rows } = await pool.query(
    `
      WITH my_groups_requests AS (
        SELECT
          g.id AS group_id,
          g.name,
          g.avatar AS group_avatar,
          u.id AS user_id,
          u.firstname,
          u.lastname,
          u.username,
          u.avatar AS user_avatar
        FROM groups g
        JOIN groups_requests gr
          ON gr.to_group_id = g.id
        JOIN users u
          ON u.id = gr.sender_user_id
        WHERE g.admin_user_id = $1
        ORDER BY gr.sent_at DESC
      ),
      paginated_data AS (
        SELECT * FROM my_groups_requests
        LIMIT $2 OFFSET $3
      )

      SELECT
        COALESCE(
          (SELECT json_agg(pd) FROM paginated_data pd),
          '[]'::JSON
        ) AS data,

        (
          SELECT COUNT(*)::INTEGER
          FROM my_groups_requests
        ) AS total
    `,
    [userID, limit, (page - 1) * limit],
  );

  const { data, total } = rows[0];

  return { data, total };
};

export const declineGroupRequests = async (userID, groupId, senderId) => {
  await pool.query(
    `
    DELETE FROM groups_requests gr
    WHERE (gr.sender_user_id = $2 AND gr.to_group_id = $3)
      AND EXISTS (
        SELECT 1 FROM groups g
        WHERE g.id = gr.to_group_id AND g.admin_user_id = $1
      )
  `,
    [userID, senderId, groupId],
  );
};

export const verifyUserInChat = async (userID, chatId) => {
  const { rows } = await pool.query(
    `
      SELECT 1
      FROM chats_participants cpts
      JOIN chats c ON c.id = cpts.chat_id
      WHERE cpts.chat_id = $1
        AND cpts.user_id = $2
        AND c.chat_type = 'group'
      LIMIT 1
    `,
    [chatId, userID],
  );

  return rows.length > 0;
};

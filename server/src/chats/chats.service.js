import pool from "../database/pool.js";

export const getChatsService = async (userID) => {
  const { rows } = await pool.query(
    `
      WITH my_chats AS (
        SELECT
          c.*
        FROM chats c
        JOIN chats_participants cpts
          ON c.id = cpts.chat_id AND cpts.user_id = $1
      ),
      users_in_chat AS (
        SELECT DISTINCT ON (m.id)
          u.id,
          cpts.chat_id,
          'user' AS type,
          u.firstname,
          u.lastname,
          u.username,
          NULL AS name,
          u.avatar,
          m.id AS message_id,
          m.message_type,
          m.media_type,
          m.content,
          m.created_at,
          m.sender_id
        FROM users u
        JOIN chats_participants cpts
          ON u.id = cpts.user_id
        LEFT JOIN messages m
          ON cpts.chat_id = m.chat_id
        WHERE cpts.chat_id IN (
          SELECT mc.id FROM my_chats mc
          WHERE mc.chat_type = 'users'
        ) AND u.id != $1
      ),
      groups_in_chat AS (
        SELECT DISTINCT ON (m.id)
          g.id,
          cpts.chat_id,
          'group' AS type,
          NULL AS firstname,
          NULL AS lastname,
          NULL AS username,
          g.name,
          g.avatar,
          m.id AS message_id,
          m.message_type,
          m.media_type,
          m.content,
          m.created_at,
          m.sender_id
        FROM groups g
        JOIN chats_participants cpts
          ON g.chat_id = cpts.chat_id
        LEFT JOIN messages m
          ON cpts.chat_id = m.chat_id
        WHERE cpts.chat_id IN (
          SELECT mc.id FROM my_chats mc
          WHERE mc.chat_type = 'group'
        )
      )

      SELECT * FROM users_in_chat      
      UNION ALL      
      SELECT * FROM groups_in_chat
      ORDER BY created_at DESC

    `,
    [userID],
  );

  const sanitizedData = rows.map((data) => {
    if (data.type == "user") {
      return {
        chat_id: data.chat_id,
        type: data.type,
        user: {
          id: data.id,
          firstname: data.firstname,
          lastname: data.lastname,
          username: data.username,
          avatar: data.avatar,
          is_me: data.id == userID,
        },
        last_message: {
          id: data.message_id,
          message_type: data.message_type,
          media_type: data.media_type,
          content: data.content,
          created_at: data.created_at,
          sender_id: data.sender_id,
          is_me: data.sender_id == userID,
        },
      };
    } else if (data.type == "group") {
      return {
        chat_id: data.chat_id,
        type: data.type,
        group: {
          id: data.id,
          name: data.name,
          avatar: data.avatar,
        },
        last_message: {
          id: data.message_id,
          message_type: data.message_type,
          media_type: data.media_type,
          content: data.content,
          created_at: data.created_at,
          sender_id: data.sender_id,
          is_me: data.sender_id == userID,
        },
      };
    }
  });

  return sanitizedData;
};

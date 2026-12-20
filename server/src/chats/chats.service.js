import pool from "../database/pool.js";
import myDate from "../utils/date.util.js";
import ServerError from "../middlewares/server.error.js";

export const getChatsService = async (userID) => {
  const { rows } = await pool.query(
    `
      WITH my_chats AS (
      SELECT c.*
      FROM chats c
      JOIN chats_participants cpts
        ON c.id = cpts.chat_id
      WHERE cpts.user_id = $1
      ),
      users_in_chat AS (
        SELECT DISTINCT ON (cpts.chat_id)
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
        FROM my_chats mc
        JOIN chats_participants cpts
          ON mc.id = cpts.chat_id
        JOIN users u
          ON u.id = cpts.user_id
        LEFT JOIN messages m
          ON mc.id = m.chat_id
        WHERE mc.chat_type = 'users'
          AND u.id != $1
        ORDER BY
            cpts.chat_id,
            m.created_at DESC NULLS LAST,
            m.id DESC
      ),
      groups_in_chat AS (
        SELECT DISTINCT ON (cpts.chat_id)
          g.id,
          cpts.chat_id,
          'group' AS type,
          NULL AS firstname,
          NULL AS lastname,
          u.username,
          g.name,
          g.avatar,
          m.id AS message_id,
          m.message_type,
          m.media_type,
          m.content,
          m.created_at,
          m.sender_id
        FROM my_chats mc
        JOIN groups g
          ON g.chat_id = mc.id
        JOIN chats_participants cpts
          ON mc.id = cpts.chat_id
        LEFT JOIN messages m
          ON mc.id = m.chat_id
        LEFT JOIN users u
          ON m.sender_id = u.id
        WHERE mc.chat_type = 'group'
        ORDER BY
            cpts.chat_id,
            m.created_at DESC NULLS LAST,
            m.id DESC
      )

    SELECT * FROM users_in_chat
    UNION ALL
    SELECT * FROM groups_in_chat
    ORDER BY created_at DESC NULLS LAST;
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
          date: myDate(data.created_at),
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
          username: data.username,
          content: data.content,
          created_at: data.created_at,
          date: myDate(data.created_at),
          sender_id: data.sender_id,
          is_me: data.sender_id == userID,
        },
      };
    }
  });

  return sanitizedData;
};

export const getUserChatMessagesService = async (userID, chatId) => {
  // getting chat
  const { rows: chat } = await pool.query(
    `
        SELECT
            id,
            chat_type
        FROM chats
        WHERE id = $1
        `,
    [chatId],
  );
  if (!chat[0]) throw new ServerError("Chat not found", 404);

  // verifying if user belongs to chat
  const { rows: isUserInChat } = await pool.query(
    `
      SELECT 1
      FROM chats_participants
      WHERE user_id = $1 AND chat_id = $2
    `,
    [userID, chatId],
  );

  if (!isUserInChat[0]) {
    throw new ServerError("You dont belong to this chat", 403);
  }

  if (chat[0].chat_type == "users") {
    // getting user
    const { rows: user } = await pool.query(
      `
    SELECT
        u.id,
        u.firstname,
        u.lastname,
        u.username,
        u.avatar,
        CASE
          WHEN EXISTS (
            SELECT 1
            FROM blocked_users
            WHERE blocker_user_id = $2
            AND blocked_user_id = u.id
        ) THEN true
        ELSE false
        END AS has_blocked,
        CASE
          WHEN EXISTS (
            SELECT 1
            FROM blocked_users
            WHERE blocker_user_id = u.id
            AND blocked_user_id = $2
        ) THEN true
        ELSE false
        END AS has_user_blocked_me
    FROM users u
    JOIN chats_participants cpts ON cpts.user_id = u.id AND cpts.chat_id = $1
    WHERE u.id != $2
    `,
      [chatId, userID],
    );

    // getting messages
    const { rows: messages } = await pool.query(
      `
    SELECT
        m.*,
        u.username,
        u.avatar
    FROM messages m
    LEFT JOIN users u
      ON m.sender_id = u.id
    WHERE chat_id = $1
    ORDER BY created_at ASC
    `,
      [chatId],
    );

    const sanitizedMessages = messages.map((message) => {
      return {
        id: message.id,
        chat_id: message.chat_id,
        username: message.username,
        avatar: message.avatar,
        message_type: message.message_type,
        sender_id: message.sender_id,
        content: message.content,
        media_type: message.media_type,
        media_url: message.media_url,
        created_at: message.created_at,
        date: myDate(message.created_at),
        deleted_at: message.deleted_at,
        is_me: message.sender_id == userID,
      };
    });

    return { chat: chat[0], user: user[0], messages: sanitizedMessages };
  } else if (chat[0].chat_type == "group") {
    const { rows: group } = await pool.query(
      `
        SELECT
          g.id,
          g.name,
          g.description,
          g.avatar
        FROM groups g
        JOIN chats_participants cpts
          ON cpts.chat_id = g.chat_id
        WHERE g.chat_id = $1
      `,
      [chat[0].id],
    );

    // getting messages
    const { rows: messages } = await pool.query(
      `
    SELECT
        m.*,
        u.username,
        u.avatar
    FROM messages m
    LEFT JOIN users u
      ON m.sender_id = u.id
    WHERE chat_id = $1
    ORDER BY created_at ASC
    `,
      [chatId],
    );

    const sanitizedMessages = messages.map((message) => {
      return {
        id: message.id,
        chat_id: message.chat_id,
        username: message.username,
        avatar: message.avatar,
        message_type: message.message_type,
        sender_id: message.sender_id,
        content: message.content,
        media_type: message.media_type,
        media_url: message.media_url,
        created_at: message.created_at,
        date: myDate(message.created_at),
        deleted_at: message.deleted_at,
        is_me: message.sender_id == userID,
      };
    });

    return { chat: chat[0], group: group[0], messages: sanitizedMessages };
  }
};

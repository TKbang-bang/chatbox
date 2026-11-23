import pool from "../database/pool.js";

// export const isUserBlockedHelper = async (userID, chatId) => {
//   // const { rows } = await pool.query(
//   //   `
//   //     WITH the_other_user AS (
//   //       SELECT
//   //         cpts.user_id
//   //       FROM chats_participants cpts
//   //       JOIN chats c
//   //         ON c.id = cpts.chat_id
//   //         AND c.chat_type = 'users'
//   //       WHERE cpts.chat_id = $2
//   //         AND cpts.user_id != $1
//   //     )

//   //     SELECT
//   //       bu.*
//   //     FROM blocked_users bu
//   //     CROSS JOIN the_other_user tou
//   //     WHERE
//   //       (
//   //         bu.blocker_user_id = $1
//   //         AND bu.blocked_user_id = tou.user_id
//   //       )
//   //       OR
//   //       (
//   //         bu.blocker_user_id = tou.user_id
//   //         AND bu.blocked_user_id = $1
//   //       )
//   //   `,
//   //   [userID, chatId],
//   // );

//   const {rows} = await pool.query(`
//       SELECT
//         bu.*
//       FROM blocked_users bu
//       JOIN chats_participants cpts
//       ON cpts.user_id = bu.blocker
//     `)

//   return rows[0];
// };

export const haveIBlockedHelper = async (userID, chatId) => {
  const { rows } = await pool.query(
    `
      SELECT
        bu.*
      FROM blocked_users bu
      JOIN chats_participants cpts
        ON bu.blocked_user_id = cpts.user_id
          AND cpts.chat_id = $2
      JOIN chats c
        ON c.id = cpts.chat_id AND c.chat_type = 'users'
      WHERE bu.blocker_user_id = $1
    `,
    [userID, chatId],
  );

  return rows[0];
};

export const amIBlockedHelper = async (userID, chatId) => {
  const { rows } = await pool.query(
    `
      SELECT
        bu.*
      FROM blocked_users bu
      JOIN chats_participants cpts
        ON bu.blocker_user_id = cpts.user_id
          AND cpts.chat_id = $2
      JOIN chats c
        ON c.id = cpts.chat_id AND c.chat_type = 'users'
      WHERE bu.blocked_user_id = $1
    `,
    [userID, chatId],
  );

  return rows[0];
};

export const getChatParticipantIdHelper = async (userID, chatId) => {
  const { rows } = await pool.query(
    `
        SELECT
            cpts.user_id
        FROM chats_participants cpts
        JOIN chats c
        ON c.id = cpts.chat_id AND  c.chat_type = 'users'
        WHERE cpts.chat_id = $2 AND cpts.user_id != $1
    `,
    [userID, chatId],
  );

  return rows[0];
};

export const getChatParticipantsHelper = async (userID, chatId) => {
  const { rows } = await pool.query(
    `
        SELECT
            cpts.user_id
        FROM chats_participants cpts
        JOIN chats c
        ON c.id = cpts.chat_id
        WHERE cpts.chat_id = $2 AND cpts.user_id != $1
    `,
    [userID, chatId],
  );

  return rows;
};

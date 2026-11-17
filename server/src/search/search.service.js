import pool from "../database/pool.js";
import ServerError from "../middlewares/server.error.js";

export const getDiscoverDataService = async (userID, type, page, limit) => {
  const where = () => {
    if (type == "all") {
      return "true";
    } else if (type == "users") {
      return `type = 'user'`;
    } else if (type == "groups") {
      return `type = 'group'`;
    } else {
      throw new ServerError("How did you mock my middleware bro???", 400);
    }
  };

  const { rows } = await pool.query(
    `
        SELECT * FROM (
            WITH my_chats AS (
                SELECT
                    c.*
                FROM chats c
                JOIN chats_participants cpts
                ON cpts.chat_id = c.id
                WHERE cpts.user_id = $1
            ),
            my_blocked_users AS (
                SELECT * FROM blocked_users
                WHERE blocker_user_id = $1
            ),
            my_users_requests AS (
                SELECT * FROM users_requests
                WHERE sender_user_id = $1
            ),
            my_groups_requests AS (
                SELECT * FROM groups_requests
                WHERE sender_user_id = $1
            ),
            discovered_users AS (
                SELECT
                    u.id,
                    u.firstname,
                    u.lastname,
                    u.username,
                    u.avatar,
                    (
                    SELECT c.id
                    FROM chats c
                    JOIN chats_participants cpts1 ON cpts1.chat_id = c.id AND cpts1.user_id = u.id
                    JOIN chats_participants cppts2 ON cppts2.chat_id = c.id AND cppts2.user_id = $1
                    WHERE c.chat_type = 'user'
                    LIMIT 1
                    ) AS chat_id
                FROM users u
            ),
            discovered_groups AS (
                SELECT
                    g.id,
                    g.chat_id,
                    g.name,
                    g.avatar,
                    COUNT(cpts.*) OVER () AS amount_of_members
                FROM groups g
                LEFT JOIN chats_participants cpts
                ON g.chat_id = cpts.chat_id
            )

            SELECT
                du.id,
                du.chat_id,
                du.firstname,
                du.lastname,
                du.username,
                NULL AS name,
                du.avatar,
                'user' AS type,
                NULL AS amount_of_members,
                CASE
                    WHEN du.chat_id IN (SELECT chat_id FROM my_chats) THEN true
                    ELSE false
                END AS is_in_chat,
                CASE
                    WHEN du.id IN (SELECT to_user_id FROM my_users_requests) THEN true
                    ELSE false
                END AS has_sent_request,
                CASE
                    WHEN EXISTS (
                        SELECT
                            mb.blocked_user_id
                        FROM my_blocked_users mb
                        WHERE mb.blocked_user_id = du.id
                    )
                    THEN true
                    ELSE false
                END AS has_blocked
            FROM discovered_users du
            
            UNION ALL

            SELECT
                dgs.id,
                dgs.chat_id,
                NULL AS firstname,
                NULL AS lastname,
                NULL AS username,
                dgs.name,
                dgs.avatar,
                'group' AS type,
                dgs.amount_of_members,
                CASE
                    WHEN dgs.chat_id IN (SELECT chat_id FROM my_chats) THEN true
                    ELSE false
                END AS is_in_chat,
                CASE
                    WHEN dgs.id IN (SELECT to_group_id FROM my_groups_requests) THEN true
                    ELSE false
                END AS has_sent_request,
                false::BOOLEAN AS has_blocked
            FROM discovered_groups dgs
        )
        WHERE ${where()}
        ORDER BY id
        LIMIT $2 OFFSET $3;
    `,
    [userID, limit, (page - 1) * limit],
  );

  const sanitizisedData = rows.map((val) => {
    if (val.type == "user") {
      return {
        id: val.id,
        firstname: val.firstname,
        lastname: val.lastname,
        username: val.username,
        avatar: val.avatar,
        type: val.type,
        is_in_chat: val.is_in_chat,
        has_sent_request: val.has_sent_request,
        has_blocked: val.has_blocked,
      };
    } else if (val.type == "group") {
      return {
        id: val.id,
        name: val.name,
        avatar: val.avatar,
        type: val.type,
        amount_of_members: val.amount_of_members,
        is_in_chat: val.is_in_chat,
        has_sent_request: val.has_sent_request,
      };
    } else {
      throw new ServerError("how the fuck did that happen???", 409);
    }
  });

  return sanitizisedData;
};

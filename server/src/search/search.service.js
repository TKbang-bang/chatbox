import pool from "../database/pool.js";
import ServerError from "../middlewares/server.error.js";

export const getDiscoverDataService = async ({
  userID,
  type,
  q,
  page,
  limit,
}) => {
  const conditions = [];
  const values = [userID];

  if (type === "users") {
    conditions.push(`type = 'user'`);
  } else if (type === "groups") {
    conditions.push(`type = 'group'`);
  }

  if (q?.trim()) {
    values.push(`%${q.trim()}%`);

    const searchIndex = values.length;

    conditions.push(`
      (
        (
          type = 'user'
          AND (
            firstname ILIKE $${searchIndex}
            OR lastname ILIKE $${searchIndex}
            OR username ILIKE $${searchIndex}
          )
        )
        OR
        (
          type = 'group'
          AND name ILIKE $${searchIndex}
        )
      )
    `);
  }

  const where = conditions.length ? conditions.join(" AND ") : "TRUE";

  values.push(limit);
  const limitIndex = values.length;

  values.push((page - 1) * limit);
  const offsetIndex = values.length;

  const { rows } = await pool.query(
    `
      WITH my_chats AS (
        SELECT
          c.id
        FROM chats c
        JOIN chats_participants cpts
          ON cpts.chat_id = c.id AND cpts.user_id = $1
      ),

      my_blocked_users AS (
        SELECT blocked_user_id
        FROM blocked_users
        WHERE blocker_user_id = $1
      ),

      my_users_requests AS (
        SELECT to_user_id
        FROM users_requests
        WHERE sender_user_id = $1
      ),

      requests_sent_to_me  AS (
        SELECT sender_user_id
        FROM users_requests
        WHERE to_user_id = $1
      ),

      my_groups_requests AS (
        SELECT to_group_id
        FROM groups_requests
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
            JOIN chats_participants cp1
              ON cp1.chat_id = c.id
              AND cp1.user_id = u.id
            JOIN chats_participants cp2
              ON cp2.chat_id = c.id
              AND cp2.user_id = $1
            WHERE c.chat_type = 'users'
            LIMIT 1
          ) AS chat_id

        FROM users u
        WHERE u.id <> $1
      ),

      discovered_groups AS (
        SELECT
          g.id,
          g.chat_id,
          g.name,
          g.avatar,
          COUNT(cpts.user_id)::INTEGER AS amount_of_members

        FROM groups g
        LEFT JOIN chats_participants cpts
          ON cpts.chat_id = g.chat_id

        GROUP BY
          g.id,
          g.chat_id,
          g.name,
          g.avatar
      ),

      discover_data AS (

        -- USERS
        SELECT
          du.id,
          du.chat_id,
          du.firstname,
          du.lastname,
          du.username,
          NULL::VARCHAR AS name,
          du.avatar,
          'user'::TEXT AS type,
          NULL::INTEGER AS amount_of_members,

          EXISTS (
            SELECT 1
            FROM my_chats mc
            WHERE mc.id = du.chat_id
          ) AS is_in_chat,

          EXISTS (
            SELECT 1
            FROM my_users_requests mur
            WHERE mur.to_user_id = du.id
          ) AS has_sent_request,
          
          EXISTS (
            SELECT 1
            FROM requests_sent_to_me mur
            WHERE mur.sender_user_id = du.id
          ) AS is_receiving_request,

          EXISTS (
            SELECT 1
            FROM my_blocked_users mbu
            WHERE mbu.blocked_user_id = du.id
          ) AS has_blocked

        FROM discovered_users du

        UNION ALL

        -- GROUPS
        SELECT
          dgs.id,
          dgs.chat_id,
          NULL::VARCHAR AS firstname,
          NULL::VARCHAR AS lastname,
          NULL::VARCHAR AS username,
          dgs.name,
          dgs.avatar,
          'group'::TEXT AS type,
          dgs.amount_of_members,

          EXISTS (
            SELECT 1
            FROM my_chats mc
            WHERE mc.id = dgs.chat_id
          ) AS is_in_chat,

          EXISTS (
            SELECT 1
            FROM my_groups_requests mgr
            WHERE mgr.to_group_id = dgs.id
          ) AS has_sent_request,

          false AS is_receiving_request,

          false AS has_blocked

        FROM discovered_groups dgs
      ),

      filtered_data AS (
        SELECT *
        FROM discover_data
        WHERE ${where}
      ),

      paginated_data AS (
        SELECT *
        FROM filtered_data
        ORDER BY id
        LIMIT $${limitIndex}
        OFFSET $${offsetIndex}
      )

      SELECT
        COALESCE(
          (SELECT json_agg(pd) FROM paginated_data pd),
          '[]'::JSON
        ) AS data,

        (
          SELECT COUNT(*)::INTEGER
          FROM filtered_data
        ) AS total;
    `,
    values,
  );

  const { data, total } = rows[0];

  // Sanitize results
  const sanitizedData = data.map((val) => {
    if (val.type === "user") {
      return {
        id: val.id,
        chat_id: val.chat_id,
        firstname: val.firstname,
        lastname: val.lastname,
        username: val.username,
        avatar: val.avatar,
        type: val.type,
        is_in_chat: val.is_in_chat,
        has_sent_request: val.has_sent_request,
        is_receiving_request: val.is_receiving_request,
        has_blocked: val.has_blocked,
      };
    }

    if (val.type === "group") {
      return {
        id: val.id,
        chat_id: val.chat_id,
        name: val.name,
        avatar: val.avatar,
        type: val.type,
        amount_of_members: val.amount_of_members,
        is_in_chat: val.is_in_chat,
        has_sent_request: val.has_sent_request,
      };
    }

    throw new ServerError("Unexpected discover result type", 409);
  });

  const totalPages = Math.ceil(total / limit);

  return {
    data: sanitizedData,
    pagination: {
      page,
      limit,
      total,
      total_pages: totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
};

export const getChatSearchService = async (userID, word) => {
  const { rows } = await pool.query(``);
};

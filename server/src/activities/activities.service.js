import pool from "../database/pool.js";
import {
  cancelGroupRequest,
  getGroupById,
  sendGroupRequest,
} from "../helpers/groups.helper.js";
import {
  cancelUserRequest,
  declineUserRequests,
  getUserById,
  getUsersRequests,
  sendUserRequest,
} from "../helpers/users.helper.js";
import ServerError from "../middlewares/server.error.js";

export const sendRequestService = async (userID, type, id) => {
  if (type == "user") {
    const userById = await getUserById(id);
    if (!userById) throw new ServerError("User not found", 404);

    await sendUserRequest(userID, id);
    return;
  } else if (type == "group") {
    const groupById = await getGroupById(id);
    if (!groupById) throw new ServerError("Group not found", 404);

    await sendGroupRequest(userID, id);
    return;
  } else {
    throw new ServerError(
      "How the fuck did you even reach this message bro????",
      409,
    );
  }
};

export const deleteRequestService = async (userID, type, id) => {
  if (type == "user") {
    await cancelUserRequest(userID, id);

    return;
  } else if (type == "group") {
    await cancelGroupRequest(userID, id);

    return;
  } else {
    throw new ServerError(
      "How the fuck did you even reach this message bro????",
      409,
    );
  }
};

export const getRequestsService = async (userID, type, page, limit) => {
  if (type == "users") {
    const { data, total } = await getUsersRequests(userID, page, limit);

    const sanitizedData = data.map((val) => {
      return {
        id: val.id,
        firstname: val.firstname,
        lastname: val.lastname,
        username: val.username,
        avatar: val.avatar,
        type: "user",
      };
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
  }
};

export const requestsDeclineService = async (userID, type, id) => {
  if (type == "user") {
    await declineUserRequests(userID, id);

    return;
  }
};

export const requestAcceptService = async (userID, type, id) => {
  if (type == "user") {
    const { rows } = await pool.query(
      "SELECT * FROM users_requests WHERE sender_user_id = $1 AND to_user_id = $2",
      [id, userID],
    );
    if (!rows[0]) throw new ServerError("request not found", 404);

    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      // creating chat
      const { rows: chat } = await client.query(
        `INSERT INTO chats (chat_type) VALUES ('users') RETURNING *`,
      );
      const chatID = chat[0].id;

      // inserting participants
      await client.query(
        `INSERT INTO chats_participants (chat_id, user_id) VALUES ($1, $2), ($1, $3)`,
        [chatID, userID, id],
      );

      // first message (system message)
      await client.query(
        `INSERT INTO messages (chat_id, message_type, content) VALUES ($1, 'system', 'Chat created')`,
        [chatID],
      );

      // deleting request
      await client.query(
        `DELETE FROM users_requests WHERE sender_user_id = $1 AND to_user_id = $2`,
        [id, userID],
      );

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");

      console.log(error);

      throw new ServerError("Internal server error", 500);
    } finally {
      client.release();
    }
  }
};

export const createGroupService = async (
  userID,
  name,
  description,
  filename,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // creating chat
    const { rows: chat } = await client.query(
      `
        INSERT INTO chats (chat_type) VALUES ('group') RETURNING *
      `,
    );

    // creating group
    await client.query(
      `INSERT INTO groups (
        chat_id,
        admin_user_id,
        name,
        description,
        avatar
      ) VALUES ($1, $2, $3, $4, $5)`,
      [chat[0].id, userID, name, description, filename],
    );

    // adding user into chat participants
    await client.query(
      `INSERT INTO chats_participants (chat_id, user_id) VALUES ($1, $2)`,
      [chat[0].id, userID],
    );

    // first message (system message)
    await client.query(
      `INSERT INTO messages (chat_id, message_type, content) VALUES ($1, 'system', 'Group created')`,
      [chat[0].id],
    );

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    throw new Error(error.message || "Internal server error");
  } finally {
    client.release();
  }
};

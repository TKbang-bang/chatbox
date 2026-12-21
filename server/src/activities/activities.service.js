import pool from "../database/pool.js";
import {
  cancelGroupRequest,
  declineGroupRequests,
  getGroupById,
  getGroupsRequests,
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
import { deleteImageService } from "../utils/uploadImages.util.js";

export const sendRequestService = async (userID, type, id) => {
  // send requests to users
  if (type === "user") {
    if (userID === id)
      throw new ServerError(
        "You are not allowed to send a request to yourself",
        400,
      );

    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      // lock both users to prevent simultaneous reciprocal requests
      const { rows: users } = await client.query(
        `
          SELECT id
          FROM users
          WHERE id = ANY($1::uuid[])
          ORDER BY id
          FOR UPDATE
        `,
        [[userID, id]],
      );
      if (users.length !== 2) throw new ServerError("User not found", 404);

      // verify if one of the users is blocked by the other
      const { rows: isUserBlocked } = await client.query(
        `
          SELECT 1
          FROM blocked_users
          WHERE (blocker_user_id = $1 AND blocked_user_id = $2)
            OR (blocker_user_id = $2 AND blocked_user_id = $1)
          LIMIT 1
        `,
        [userID, id],
      );
      if (isUserBlocked[0])
        throw new ServerError(
          "You cannot send a request because one of you has blocked the other",
          403,
        );

      // verify if a request already exists in either direction
      const { rows: existsRequest } = await client.query(
        `
          SELECT 1
          FROM users_requests
          WHERE
            (sender_user_id = $1 AND to_user_id = $2)
            OR
            (sender_user_id = $2 AND to_user_id = $1)
          LIMIT 1
        `,
        [userID, id],
      );
      if (existsRequest[0])
        throw new ServerError(
          "A request has already been sent between you and this user",
          409,
        );

      // verify if a private chat already exists between both users
      const { rows: existsChat } = await client.query(
        `
          SELECT 1
          FROM chats_participants cpts
          JOIN chats c
            ON c.id = cpts.chat_id
          WHERE
            c.chat_type = 'users'
            AND cpts.user_id = $1
            AND EXISTS (
              SELECT 1
              FROM chats_participants cpts2
              WHERE
                cpts2.chat_id = c.id
                AND cpts2.user_id = $2
            )
          LIMIT 1
        `,
        [userID, id],
      );
      if (existsChat[0]) throw new ServerError("Chat already exists", 409);

      // create the request
      await client.query(
        `
          INSERT INTO users_requests
            (sender_user_id, to_user_id)
          VALUES ($1, $2)
        `,
        [userID, id],
      );

      await client.query("COMMIT");
      return;
    } catch (error) {
      await client.query("ROLLBACK");

      // handle a duplicate request if another code path bypasses the locks
      if (error.code === "23505")
        throw new ServerError(
          "A request has already been sent between you and this user",
          409,
        );

      throw error;
    } finally {
      client.release();
    }
  }

  // send requests to groups
  if (type === "group") {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      // lock group to prevent concurrent membership changes
      const { rows: group } = await client.query(
        `
        SELECT id, chat_id
        FROM groups
        WHERE id = $1
        FOR UPDATE
      `,
        [id],
      );
      if (!group[0]) throw new ServerError("Group not found", 404);

      // verify user is not already a member
      const { rows: existsMember } = await client.query(
        `
        SELECT 1
        FROM chats_participants
        WHERE chat_id = $1 AND user_id = $2
      `,
        [group[0].chat_id, userID],
      );
      if (existsMember[0])
        throw new ServerError("You already belong to this group", 409);

      // create group request
      await client.query(
        `
        INSERT INTO groups_requests (sender_user_id, to_group_id)
        VALUES ($1, $2)
        `,
        [userID, id],
      );

      await client.query("COMMIT");
      return;
    } catch (error) {
      await client.query("ROLLBACK");

      if (error.code === "23505")
        throw new ServerError(
          "A request has already been sent to this group",
          409,
        );

      throw error;
    } finally {
      client.release();
    }
  }

  throw new ServerError("Invalid request type", 400);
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
  } else if (type == "groups") {
    const { data, total } = await getGroupsRequests(userID, page, limit);

    const sanitizedData = data.map((val) => {
      return {
        group_id: val.group_id,
        name: val.name,
        group_avatar: val.group_avatar,
        user_id: val.user_id,
        firstname: val.firstname,
        lastname: val.lastname,
        username: val.username,
        user_avatar: val.user_avatar,
        type: "group",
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

export const groupRequestsDeclineService = async (
  userID,
  senderId,
  groupId,
) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // verify admin permission and lock the group
    const { rows: group } = await client.query(
      `
        SELECT id
        FROM groups
        WHERE id = $1
        FOR UPDATE
      `,
      [groupId],
    );
    if (!group[0]) {
      throw new ServerError("Group not found", 404);
    }
    if (group[0].admin_user_id !== userID)
      throw new ServerError("You are not allowed", 403);

    // verify that the request exists and lock it
    const { rows: request } = await client.query(
      `
        SELECT 1
        FROM groups_requests
        WHERE sender_user_id = $1
          AND to_group_id = $2
        FOR UPDATE
      `,
      [senderId, groupId],
    );
    if (!request[0]) throw new ServerError("User request was not found", 404);

    // delete the request
    const deletedRequest = await declineGroupRequests(
      client,
      senderId,
      groupId,
    );
    if (deletedRequest.rowCount !== 1)
      throw new ServerError("Request is no longer available", 409);

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    if (error instanceof ServerError) {
      throw error;
    }

    throw new ServerError("Internal server error", 500);
  } finally {
    client.release();
  }
};

export const requestAcceptService = async (userID, id) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // verify if the request exists and lock it
    const { rows: request } = await client.query(
      `
        SELECT id
        FROM users_requests
        WHERE sender_user_id = $1
          AND to_user_id = $2
        FOR UPDATE
      `,
      [id, userID],
    );
    if (!request[0]) {
      throw new ServerError("Request not found", 404);
    }

    // verify if a private chat already exists between both users
    const { rows: existsChat } = await client.query(
      `
        SELECT 1
        FROM chats_participants cpts
        JOIN chats c
          ON c.id = cpts.chat_id
        WHERE c.chat_type = 'users'
          AND cpts.user_id = $1
          AND EXISTS (
            SELECT 1
            FROM chats_participants cpts2
            WHERE cpts2.chat_id = cpts.chat_id
              AND cpts2.user_id = $2
          )
        LIMIT 1
      `,
      [userID, id],
    );
    if (existsChat[0]) {
      throw new ServerError(
        "Private chat already exists between you and this user",
        409,
      );
    }

    // creating private chat
    const { rows: chat } = await client.query(
      `
        INSERT INTO chats (chat_type)
        VALUES ('users')
        RETURNING id
      `,
    );
    if (chat.length !== 1) {
      throw new Error("Failed to create private chat");
    }

    const chatID = chat[0].id;

    // insert both participants
    const participants = await client.query(
      `
        INSERT INTO chats_participants (chat_id, user_id)
        VALUES ($1, $2), ($1, $3)
      `,
      [chatID, userID, id],
    );
    if (participants.rowCount !== 2) {
      throw new Error("Failed to add chat participants");
    }

    // create the initial system message
    const message = await client.query(
      `
        INSERT INTO messages (chat_id, message_type, content)
        VALUES ($1, 'system', 'Chat created')
      `,
      [chatID],
    );
    if (message.rowCount !== 1) {
      throw new Error("Failed to create initial chat message");
    }

    // delete the accepted request
    const deletedRequest = await client.query(
      `
        DELETE FROM users_requests
        WHERE sender_user_id = $1
          AND to_user_id = $2
      `,
      [id, userID],
    );
    if (deletedRequest.rowCount !== 1) {
      throw new ServerError("Request is no longer available", 409);
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    if (error instanceof ServerError) {
      throw error;
    }

    if (error.code === "23505") {
      throw new ServerError(
        "Private chat already exists between you and this user",
        409,
      );
    }

    throw new ServerError("Internal server error", 500);
  } finally {
    client.release();
  }
};

export const groupRequestAcceptService = async (userID, senderId, groupId) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // verify if the group exists
    const { rows: group } = await client.query(
      `
        SELECT
          *
        FROM groups
        WHERE id = $1
      `,
      [groupId],
    );
    if (!group[0]) {
      throw new ServerError("Group not found", 404);
    }
    // verify if user is admin
    if (group[0].admin_user_id !== userID)
      throw new ServerError("You are not allowed", 403);

    // verify if the request exists and lock it
    const { rows: request } = await client.query(
      `
        SELECT 1
        FROM groups_requests
        WHERE sender_user_id = $1
          AND to_group_id = $2
        FOR UPDATE
      `,
      [senderId, groupId],
    );
    if (!request[0]) {
      throw new ServerError("User request was not found", 404);
    }

    // verify if the user exists
    const { rows: user } = await client.query(
      `
        SELECT username
        FROM users
        WHERE id = $1
      `,
      [senderId],
    );
    if (!user[0]) throw new ServerError("User not found", 404);

    // adding user to group chat
    const addingUser = await client.query(
      `
        INSERT INTO chats_participants
          (chat_id, user_id)
        VALUES ($1, $2)
      `,
      [group[0].chat_id, senderId],
    );
    if (addingUser.rowCount !== 1)
      throw new Error("Failed to add user to group");

    // creating join system message
    const joinMessage = await client.query(
      `
        INSERT INTO messages
          (chat_id, message_type, content)
        VALUES ($1, 'system', $2)
      `,
      [group[0].chat_id, `${user[0].username} has joined the chat`],
    );
    if (joinMessage.rowCount !== 1)
      throw new Error("Failed to create join message");

    // delete accepted request
    const deletedRequest = await client.query(
      `
        DELETE FROM groups_requests
        WHERE sender_user_id = $1
          AND to_group_id = $2
      `,
      [senderId, groupId],
    );
    if (deletedRequest.rowCount !== 1)
      throw new ServerError("Request is no longer available", 409);

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    if (error instanceof ServerError) {
      throw error;
    }

    if (error.code === "23505") {
      throw new ServerError("User already belongs to this group", 409);
    }

    throw new ServerError("Internal server error", 500);
  } finally {
    client.release();
  }
};

export const createGroupService = async (
  userID,
  name,
  description,
  { avatar, avatarPublicId },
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
        avatar,
        avatar_public_id
      ) VALUES ($1, $2, $3, $4, $5, $6)`,
      [chat[0].id, userID, name, description, avatar, avatarPublicId],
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

export const getUserInfoService = async (userID) => {
  const { rows: user } = await pool.query(
    `
    SELECT
      firstname,
      lastname,
      username,
      avatar
    FROM users
    WHERE id = $1
  `,
    [userID],
  );

  return user[0];
};

export const updateUserProfileService = async (
  userID,
  { avatar, avatarPublicId },
) => {
  const { rows } = await pool.query(
    `
      WITH previous AS (
        SELECT avatar_public_id
        FROM users
        WHERE id = $1
      )
      UPDATE users
      SET avatar = $2,
          avatar_public_id = $3
      WHERE id = $1
      RETURNING
        (SELECT avatar_public_id FROM previous)
        AS old_avatar_public_id
    `,
    [userID, avatar, avatarPublicId],
  );

  if (!rows.length) {
    throw new ServerError("User not found", 404);
  }

  const oldAvatarPublicId = rows[0].old_avatar_public_id;

  if (oldAvatarPublicId) {
    try {
      await deleteImageService(oldAvatarPublicId);
    } catch (error) {
      console.error("Failed to delete previous profile image:", error);
    }
  }

  return rows[0];
};

export const blockUserService = async (userID, userId) => {
  if (userID === userId)
    throw new ServerError("You cannot block yourself", 400);

  await pool.query(
    `
      INSERT INTO blocked_users
        (blocker_user_id, blocked_user_id)
      VALUES ($1, $2) ON CONFLICT DO NOTHING
    `,
    [userID, userId],
  );
};

export const unblockUserService = async (userID, userId) => {
  await pool.query(
    `
      DELETE FROM blocked_users
      WHERE blocker_user_id = $1 AND blocked_user_id = $2
    `,
    [userID, userId],
  );
};

export const leaveGroupService = async (userID, groupId) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // get and lock group
    const { rows: group } = await client.query(
      `
        SELECT id, chat_id, admin_user_id
        FROM groups
        WHERE id = $1
        FOR UPDATE
      `,
      [groupId],
    );
    if (!group[0]) throw new ServerError("Group not found", 404);

    // get current user
    const { rows: currentUser } = await client.query(
      `SELECT username FROM users WHERE id = $1`,
      [userID],
    );
    if (!currentUser[0]) throw new ServerError("User not found", 404);

    // if user is admin, assign a new admin
    if (group[0].admin_user_id === userID) {
      const { rows: newAdmin } = await client.query(
        `
          SELECT u.id, u.username
          FROM users u
          JOIN chats_participants cpts
            ON cpts.user_id = u.id
          WHERE cpts.chat_id = $1
            AND u.id <> $2
          ORDER BY cpts.joined_at ASC
          LIMIT 1
          FOR UPDATE OF u
        `,
        [group[0].chat_id, userID],
      );
      if (!newAdmin[0])
        throw new ServerError(
          "You cannot leave because you are the only group member",
          409,
        );

      const updatedAdmin = await client.query(
        `
          UPDATE groups
          SET admin_user_id = $1
          WHERE id = $2
        `,
        [newAdmin[0].id, groupId],
      );
      if (updatedAdmin.rowCount !== 1)
        throw new Error("Failed to assign new group admin");

      // new admin system message
      await client.query(
        `
          INSERT INTO messages (chat_id, message_type, content)
          VALUES ($1, 'system', $2)
        `,
        [group[0].chat_id, `${newAdmin[0].username} is now admin`],
      );
    }

    // remove user from group
    const deletedUser = await client.query(
      `
        DELETE FROM chats_participants
        WHERE chat_id = $1 AND user_id = $2
      `,
      [group[0].chat_id, userID],
    );
    if (deletedUser.rowCount !== 1)
      throw new ServerError("You are not a member of this group", 409);

    // leave system message
    const leaveMessage = await client.query(
      `
        INSERT INTO messages (chat_id, message_type, content)
        VALUES ($1, 'system', $2)
      `,
      [group[0].chat_id, `${currentUser[0].username} left the chat`],
    );
    if (leaveMessage.rowCount !== 1)
      throw new Error("Failed to create leave message");

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    if (error instanceof ServerError) {
      throw error;
    }

    throw new ServerError("Internal server error", 500);
  } finally {
    client.release();
  }
};

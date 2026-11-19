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

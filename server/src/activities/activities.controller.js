import { unlink } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

import {
  blockUserService,
  createGroupService,
  deleteRequestService,
  getRequestsService,
  getUserInfoService,
  groupRequestAcceptService,
  groupRequestsDeclineService,
  leaveGroupService,
  requestAcceptService,
  requestsDeclineService,
  sendRequestService,
  unblockUserService,
  updateUserProfileService,
} from "./activities.service.js";
import ServerError from "../middlewares/server.error.js";
import {
  deleteImageService,
  uploadImageService,
} from "../utils/uploadImages.util.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const sendRequestConroller = async (req, res, next) => {
  try {
    const { id } = req.body;
    const { type } = req.params;
    const { userID } = req;

    await sendRequestService(userID, type, id);

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const deleteRequestController = async (req, res, next) => {
  try {
    const { type, id } = req.params;
    const { userID } = req;

    await deleteRequestService(userID, type, id);

    res.status(204).end();
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const getRequestsController = async (req, res, next) => {
  try {
    const { t, limit, page } = req.newQueries;
    const { userID } = req;

    const data = await getRequestsService(userID, t, page, limit);

    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const requestsDeclineController = async (req, res, next) => {
  try {
    const { type, id } = req.body;
    const { userID } = req;

    await requestsDeclineService(userID, type, id);

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const groupRequestsDeclineController = async (req, res, next) => {
  try {
    const { groupId, userId } = req.body;
    const { userID } = req;

    await groupRequestsDeclineService(userID, userId, groupId);

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const requestAcceptController = async (req, res, next) => {
  try {
    const { id } = req.body;
    const { userID } = req;

    await requestAcceptService(userID, id);

    res.status(201).json({ message: "Chat created" });
  } catch (error) {
    next(error);
  }
};

export const groupRequestAcceptController = async (req, res, next) => {
  try {
    const { userId, groupId } = req.body;
    const { userID } = req;

    await groupRequestAcceptService(userID, userId, groupId);

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const createGroupController = async (req, res, next) => {
  let newImage;
  let databaseUpdated = false;

  try {
    const { name, description } = req.body;
    const { userID } = req;

    if (!req.file) throw new ServerError("Profile image is required", 400);
    // const { filename } = req.file;

    // upload new image
    newImage = await uploadImageService(req.file.buffer);

    await createGroupService(userID, name, description, {
      avatar: newImage.url,
      avatarPublicId: newImage.public_id,
    });

    databaseUpdated = true;

    res.status(204).end();
  } catch (error) {
    // delete new image only if database wasn't updated
    if (newImage?.public_id && !databaseUpdated) {
      try {
        await deleteImageService(newImage.public_id);
      } catch (deleteError) {
        console.error("Failed to delete new avatar:", deleteError);
      }
    }

    next(error);
  }
};

export const getUserInfoController = async (req, res, next) => {
  try {
    const { userID } = req;

    const result = await getUserInfoService(userID);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const updateUserProfileController = async (req, res, next) => {
  let newImage;
  let databaseUpdated = false;

  try {
    const { userID } = req;

    if (!req.file) throw new ServerError("Profile image is required", 400);

    // upload new image
    newImage = await uploadImageService(req.file.buffer);

    // pdate database
    await updateUserProfileService(userID, {
      avatar: newImage.url,
      avatarPublicId: newImage.public_id,
    });

    databaseUpdated = true;

    res.status(204).end();
  } catch (error) {
    // delete new image only if database wasn't updated
    if (newImage?.public_id && !databaseUpdated) {
      try {
        await deleteImageService(newImage.public_id);
      } catch (deleteError) {
        console.error("Failed to delete new avatar:", deleteError);
      }
    }

    next(error);
  }
};

export const blockUserController = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const { userID } = req;

    await blockUserService(userID, userId);

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const unblockUserController = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const { userID } = req;

    await unblockUserService(userID, userId);

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const leaveGroupController = async (req, res, next) => {
  try {
    const { groupId } = req.body;
    const { userID } = req;

    await leaveGroupService(userID, groupId);

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

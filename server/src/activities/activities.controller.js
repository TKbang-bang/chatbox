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
    const { t, limit, page } = req.query;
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
    const { group_id, user_id, type } = req.body;
    const { userID } = req;

    await groupRequestsDeclineService(userID, user_id, group_id, type);

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const requestAcceptController = async (req, res, next) => {
  try {
    const { id, type } = req.body;
    const { userID } = req;

    await requestAcceptService(userID, type, id);

    res.status(201).json({ message: "Chat created" });
  } catch (error) {
    next(error);
  }
};

export const groupRequestAcceptController = async (req, res, next) => {
  try {
    const { userId, groupId, type } = req.body;
    const { userID } = req;

    await groupRequestAcceptService(userID, userId, groupId);

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const createGroupController = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const { userID } = req;
    const { filename } = req.file;

    await createGroupService(userID, name, description, filename);

    res.status(204).end();
  } catch (error) {
    req.file && (await unlink(req.file.path));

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
  try {
    const { filename } = req.file;
    const { userID } = req;

    await updateUserProfileService(userID, filename);

    res.status(204).end();
  } catch (error) {
    req.file && (await unlink(req.file.path));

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

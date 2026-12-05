import ServerError from "../middlewares/server.error.js";
import {
  requestTypeValidation,
  typesValidation,
  UUIDValidation,
} from "./activities.validations.js";

export const sendRequestMiddleware = (req, res, next) => {
  try {
    const { id } = req.body;
    const { type } = req.params;

    requestTypeValidation(type);
    UUIDValidation(id);

    next();
  } catch (error) {
    next(error);
  }
};

export const deleteRequestMiddleware = (req, res, next) => {
  try {
    const { type, id } = req.params;

    requestTypeValidation(type);
    UUIDValidation(id);

    next();
  } catch (error) {
    next(error);
  }
};

export const getRequestsMiddleware = (req, res, next) => {
  try {
    let { t, limit, page } = req.query;

    typesValidation(t);

    // limit validation
    limit = limit ? limit : 5;
    if (isNaN(Number.isInteger(limit)))
      throw new ServerError("Limit must be a number", 400);
    if (Number.isInteger(limit) < 5 || Number.isInteger(limit) > 50)
      throw new ServerError("Limit should not be between 5 and 50", 400);

    // page validation
    page = page ? page : 1;
    if (isNaN(Number.isInteger(page)))
      throw new ServerError("Page must be a number", 400);
    if (page < 1) page = 1;

    next();
  } catch (error) {
    next(error);
  }
};

export const requestsDeclineMiddleware = (req, res, next) => {
  try {
    const { type, id } = req.body;

    // type validation
    if (type != "user") throw new ServerError("Invalid type", 400);
    // id validation
    UUIDValidation(id);

    next();
  } catch (error) {
    next(error);
  }
};

export const groupRequestsDeclineMiddleware = (req, res, next) => {
  try {
    const { groupId, userId, type } = req.body;

    // ids validation
    UUIDValidation(groupId);
    UUIDValidation(userId);

    // type validation
    if (type != "group") throw new ServerError("Invalid type", 400);

    next();
  } catch (error) {
    next(error);
  }
};

export const createGroupMiddleware = (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) throw new ServerError("Missing data", 400);

    if (typeof name != "string" || typeof description != "string")
      throw new ServerError("Data must be string", 400);

    if (name.length < 3 || name.length > 30)
      throw new ServerError("Name should be between 3 and 30 characters", 400);
    if (description.length < 3 || description.length > 200)
      throw new ServerError(
        "Description should be between 3 and 200 characters",
        400,
      );

    next();
  } catch (error) {
    next(error);
  }
};

export const blockUserMiddleware = (req, res, next) => {
  try {
    const { userId } = req.body;

    UUIDValidation(userId);

    next();
  } catch (error) {
    next(error);
  }
};
export const leaveGroupMiddleware = (req, res, next) => {
  try {
    const { groupId } = req.body;

    UUIDValidation(groupId);

    next();
  } catch (error) {
    next(error);
  }
};

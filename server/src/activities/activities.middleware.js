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

    // Pagination validation
    limit = limit === undefined ? 5 : Number(limit);
    page = page === undefined ? 1 : Number(page);

    if (!Number.isInteger(limit))
      throw new ServerError("Limit must be an integer", 400);

    if (limit < 5 || limit > 50)
      throw new ServerError("Limit should be between 5 and 50", 400);

    if (!Number.isInteger(page))
      throw new ServerError("Page must be an integer", 400);

    if (page < 1) throw new ServerError("Page must be greater than 0", 400);

    req.newQueries = { t, limit, page };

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

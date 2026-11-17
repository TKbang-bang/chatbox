import ServerError from "../middlewares/server.error.js";

export const getDiscoverDataMiddleware = (req, res, next) => {
  try {
    const { type } = req.params;
    const { page, limit } = req.query;

    // Type validation
    const allowedTypes = ["all", "users", "groups"];

    if (!type || !allowedTypes.includes(type)) {
      throw new ServerError("Invalid type", 400);
    }

    // Pagination validation
    const newPage = page === undefined ? 1 : Number(page);
    const newLimit = limit === undefined ? 10 : Number(limit);

    if (!Number.isSafeInteger(newPage) || newPage < 1) {
      throw new ServerError("Invalid pagination page", 400);
    }

    if (!Number.isSafeInteger(newLimit) || newLimit < 5 || newLimit > 20) {
      throw new ServerError("Invalid pagination limit", 400);
    }

    req.newQueries = {
      page: newPage,
      limit: newLimit,
    };

    next();
  } catch (error) {
    next(error);
  }
};

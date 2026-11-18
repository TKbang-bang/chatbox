import ServerError from "../middlewares/server.error.js";

export const getDiscoverDataMiddleware = (req, res, next) => {
  try {
    const { t, q, page, limit } = req.query;

    // Type validation
    const allowedTypes = ["all", "users", "groups"];

    if (!t || !allowedTypes.includes(t)) {
      throw new ServerError("Invalid type", 400);
    }

    if (q) {
      if (typeof q != "string")
        throw new ServerError("Searched word should be a string", 400);

      if (q.length > 50)
        throw new ServerError(
          "Searched word should not have more than 50 characters",
          400,
        );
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
      t,
      q,
      page: newPage,
      limit: newLimit,
    };

    next();
  } catch (error) {
    next(error);
  }
};

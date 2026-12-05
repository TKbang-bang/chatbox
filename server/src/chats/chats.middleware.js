import ServerError from "../middlewares/server.error.js";

export const getUserInChatMiddleware = (req, res, next) => {
  try {
    const { chatId } = req.params;

    if (!chatId) throw new ServerError("Chat id is required", 400);

    if (typeof chatId != "string")
      throw new ServerError("Inavlid chat id", 400);

    const lilIds = chatId.split("-");

    if (lilIds.length != 5) throw new ServerError("Inavlid id", 400);
    if (lilIds[0].length != 8) throw new ServerError("Inavlid id", 400);
    if (lilIds[1].length != 4 || lilIds[2].length != 4 || lilIds[3].length != 4)
      throw new ServerError("Inavlid id", 400);
    if (lilIds[4].length != 12) throw new ServerError("Inavlid id", 400);

    next();
  } catch (error) {
    next(error);
  }
};

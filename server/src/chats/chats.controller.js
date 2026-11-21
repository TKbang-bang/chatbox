import { getChatsService } from "./chats.service.js";

export const getChatsController = async (req, res, next) => {
  try {
    const { userID } = req;

    const result = await getChatsService(userID);

    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    next(error);
  }
};

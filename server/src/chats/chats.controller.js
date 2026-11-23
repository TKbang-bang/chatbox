import {
  getChatsService,
  getUserChatMessagesService,
} from "./chats.service.js";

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

export const getUserInChatController = async (req, res, next) => {
  try {
    const { chatId } = req.params;
    const { userID } = req;

    const chat = await getUserChatMessagesService(userID, chatId);

    res.status(200).json(chat);
  } catch (error) {
    next(error);
  }
};

export const getChatsController = async (req, res, next) => {
  try {
    const { userID } = req;

    res.status(200).json({ message: "Chats available" });
  } catch (error) {
    next(error);
  }
};

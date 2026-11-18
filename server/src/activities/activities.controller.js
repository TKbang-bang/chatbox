import {
  deleteRequestService,
  sendRequestService,
} from "./activities.service.js";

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

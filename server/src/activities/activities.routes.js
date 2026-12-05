import { Router } from "express";
import {
  blockUserController,
  createGroupController,
  deleteRequestController,
  getRequestsController,
  getUserInfoController,
  groupRequestAcceptController,
  groupRequestsDeclineController,
  leaveGroupController,
  requestAcceptController,
  requestsDeclineController,
  sendRequestConroller,
  unblockUserController,
  updateUserProfileController,
} from "./activities.controller.js";
import upload from "../utils/multer.js";
import {
  blockUserMiddleware,
  createGroupMiddleware,
  deleteRequestMiddleware,
  getRequestsMiddleware,
  groupRequestsDeclineMiddleware,
  leaveGroupMiddleware,
  requestsDeclineMiddleware,
  sendRequestMiddleware,
} from "./activities.middleware.js";

const activitiesRoutes = Router();

activitiesRoutes.post(
  "/:type/request",
  sendRequestMiddleware,
  sendRequestConroller,
);
activitiesRoutes.delete(
  "/:type/request/:id",
  deleteRequestMiddleware,
  deleteRequestController,
);
activitiesRoutes.get("/requests", getRequestsMiddleware, getRequestsController);
// users
activitiesRoutes.post(
  "/requests/decline",
  requestsDeclineMiddleware,
  requestsDeclineController,
);
activitiesRoutes.post(
  "/requests/accept",
  requestsDeclineMiddleware,
  requestAcceptController,
);
// groups
activitiesRoutes.post(
  "/requests/decline/group",
  groupRequestsDeclineMiddleware,
  groupRequestsDeclineController,
);
activitiesRoutes.post(
  "/requests/accept/group",
  groupRequestsDeclineMiddleware,
  groupRequestAcceptController,
);
activitiesRoutes.post(
  "/create/group",
  upload.single("group_profille"),
  createGroupMiddleware,
  createGroupController,
);
activitiesRoutes.get("/user/profile", getUserInfoController);
activitiesRoutes.patch(
  "/user/profile/update",
  upload.single("profile"),
  updateUserProfileController,
);
activitiesRoutes.post("/user/block", blockUserMiddleware, blockUserController);
activitiesRoutes.post(
  "/user/unblock",
  blockUserMiddleware,
  unblockUserController,
);

activitiesRoutes.post(
  "/group/leave",
  leaveGroupMiddleware,
  leaveGroupController,
);

export default activitiesRoutes;

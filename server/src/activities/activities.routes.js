import { Router } from "express";
import {
  createGroupController,
  deleteRequestController,
  getRequestsController,
  getUserInfoController,
  groupRequestAcceptController,
  groupRequestsDeclineController,
  requestAcceptController,
  requestsDeclineController,
  sendRequestConroller,
  updateUserProfileController,
} from "./activities.controller.js";
import upload from "../utils/multer.js";

const activitiesRoutes = Router();

activitiesRoutes.post("/:type/request", sendRequestConroller);
activitiesRoutes.delete("/:type/request/:id", deleteRequestController);
activitiesRoutes.get("/requests", getRequestsController);
// users
activitiesRoutes.post("/requests/decline", requestsDeclineController);
activitiesRoutes.post("/requests/accept", requestAcceptController);
// groups
activitiesRoutes.post(
  "/requests/decline/group",
  groupRequestsDeclineController,
);
activitiesRoutes.post("/requests/accept/group", groupRequestAcceptController);
activitiesRoutes.post(
  "/create/group",
  upload.single("group_profille"),
  createGroupController,
);
activitiesRoutes.get("/user/profile", getUserInfoController);
activitiesRoutes.patch(
  "/user/profile/update",
  upload.single("profile"),
  updateUserProfileController,
);

export default activitiesRoutes;

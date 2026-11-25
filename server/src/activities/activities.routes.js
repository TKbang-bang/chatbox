import { Router } from "express";
import {
  createGroupController,
  deleteRequestController,
  getRequestsController,
  requestAcceptController,
  requestsDeclineController,
  sendRequestConroller,
} from "./activities.controller.js";
import upload from "../utils/multer.js";

const activitiesRoutes = Router();

activitiesRoutes.post("/:type/request", sendRequestConroller);
activitiesRoutes.delete("/:type/request/:id", deleteRequestController);
activitiesRoutes.get("/requests", getRequestsController);
activitiesRoutes.post("/requests/decline", requestsDeclineController);
activitiesRoutes.post("/requests/accept", requestAcceptController);
activitiesRoutes.post(
  "/create/group",
  upload.single("group_profille"),
  createGroupController,
);

export default activitiesRoutes;

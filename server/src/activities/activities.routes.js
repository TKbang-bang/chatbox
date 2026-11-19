import { Router } from "express";
import {
  deleteRequestController,
  getRequestsController,
  requestAcceptController,
  requestsDeclineController,
  sendRequestConroller,
} from "./activities.controller.js";

const activitiesRoutes = Router();

activitiesRoutes.post("/:type/request", sendRequestConroller);
activitiesRoutes.delete("/:type/request/:id", deleteRequestController);
activitiesRoutes.get("/requests", getRequestsController);
activitiesRoutes.post("/requests/decline", requestsDeclineController);
activitiesRoutes.post("/requests/accept", requestAcceptController);

export default activitiesRoutes;

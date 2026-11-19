import { Router } from "express";
import {
  deleteRequestController,
  getRequestsController,
  requestsDeclineController,
  sendRequestConroller,
} from "./activities.controller.js";

const activitiesRoutes = Router();

activitiesRoutes.post("/:type/request", sendRequestConroller);
activitiesRoutes.delete("/:type/request/:id", deleteRequestController);
activitiesRoutes.get("/requests", getRequestsController);
activitiesRoutes.post("/requests/decline", requestsDeclineController);

export default activitiesRoutes;

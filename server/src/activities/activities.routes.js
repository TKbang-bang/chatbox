import { Router } from "express";
import {
  deleteRequestController,
  sendRequestConroller,
} from "./activities.controller.js";

const activitiesRoutes = Router();

activitiesRoutes.post("/:type/request", sendRequestConroller);
activitiesRoutes.delete("/:type/request/:id", deleteRequestController);

export default activitiesRoutes;

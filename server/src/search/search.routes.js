import { Router } from "express";
import { getDiscoverDataController } from "./search.controller.js";
import { getDiscoverDataMiddleware } from "./search.middleware.js";

const searchRoutes = Router();

searchRoutes.get(
  "/discover",
  getDiscoverDataMiddleware,
  getDiscoverDataController,
);

export default searchRoutes;

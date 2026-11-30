import { Router } from "express";
import {
  getChatSearchCotroller,
  getDiscoverDataController,
} from "./search.controller.js";
import { getDiscoverDataMiddleware } from "./search.middleware.js";

const searchRoutes = Router();

searchRoutes.get(
  "/discover",
  getDiscoverDataMiddleware,
  getDiscoverDataController,
);

searchRoutes.get("/chat/:word", getChatSearchCotroller);

export default searchRoutes;

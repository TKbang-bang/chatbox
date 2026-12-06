import { Router } from "express";

import {
  isUserLoggedController,
  logoutController,
  signinController,
  signupController,
} from "./auth.controller.js";
import { signinMiddleware, signupMiddleware } from "./auth.middleware.js";
import sessionMiddleware from "../middlewares/session.middleware.js";

const authRoutes = Router();

authRoutes.post("/signup", signupMiddleware, signupController);
authRoutes.post("/signin", signinMiddleware, signinController);
authRoutes.get("/is_logged", sessionMiddleware, isUserLoggedController);
authRoutes.get("/logout", sessionMiddleware, logoutController);

export default authRoutes;

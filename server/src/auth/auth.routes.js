import { Router } from "express";

import { signinController, signupController } from "./auth.controller.js";
import {
  isUserLogged,
  logoutController,
  signinMiddleware,
  signupMiddleware,
} from "./auth.middleware.js";
import sessionMiddleware from "../middlewares/session.middleware.js";

const authRoutes = Router();

authRoutes.post("/signup", signupMiddleware, signupController);
authRoutes.post("/signin", signinMiddleware, signinController);
authRoutes.get("/is_logged", sessionMiddleware, isUserLogged);
authRoutes.get("/logout", sessionMiddleware, logoutController);

export default authRoutes;

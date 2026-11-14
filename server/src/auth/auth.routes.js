import { Router } from "express";

import { signinController, signupController } from "./auth.controller.js";
import { signinMiddleware, signupMiddleware } from "./auth.middleware.js";

const authRoutes = Router();

authRoutes.post("/signup", signupMiddleware, signupController);
authRoutes.post("/signin", signinMiddleware, signinController);

export default authRoutes;

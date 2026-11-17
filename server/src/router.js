import { Router } from "express";
import authRoutes from "./auth/auth.routes.js";
import searchRoutes from "./search/search.routes.js";
import sessionMiddleware from "./middlewares/session.middleware.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/search", sessionMiddleware, searchRoutes);

export default router;

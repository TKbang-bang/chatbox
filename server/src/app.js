import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

import router from "./router.js";
import errorHandler from "./middlewares/error.middleware.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// creating express application
const app = express();

// setters
app.set("trust proxy", 1);

// middlewares
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    exposedHeaders: ["access-token"],
    methods: ["GET", "POST", "DELETE", "PATCH"],
  }),
);
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "../public")));

// routes
app.use(router);

// errors
app.use(errorHandler);

export default app;

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import router from "./router.js";
import errorHandler from "./middlewares/error.middleware.js";

// creating express application
const app = express();

// middlewares
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    exposedHeaders: ["access-token"],
    methods: ["GET", "POST", "DELETE"],
  }),
);
app.use(cookieParser());

// routes
app.use(router);

// errors
app.use(errorHandler);

export default app;

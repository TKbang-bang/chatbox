import { Router } from "express";
import {
  getChatsController,
  getUserInChatController,
} from "./chats.controller.js";
import { getUserInChatMiddleware } from "./chats.middleware.js";

const chatsRoutes = Router();

chatsRoutes.get("/", getChatsController);
chatsRoutes.get("/:chatId", getUserInChatMiddleware, getUserInChatController);

export default chatsRoutes;

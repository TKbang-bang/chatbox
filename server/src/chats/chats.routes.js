import { Router } from "express";
import {
  getChatsController,
  getUserInChatController,
} from "./chats.controller.js";

const chatsRoutes = Router();

chatsRoutes.get("/", getChatsController);
chatsRoutes.get("/:chatId", getUserInChatController);

export default chatsRoutes;

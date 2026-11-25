import React from "react";
import { Route, Routes } from "react-router-dom";
import EmptyChat from "./chats/EmptyChat";
import Chat from "./chats/Chat";
import ChatAside from "../components/ChatAside";

import "../styles/views/chat_container.css";
import NewGroup from "./NewGroup";

function ChatContainer() {
  return (
    <section className="chat_container">
      <ChatAside />

      <Routes>
        <Route path="/chats/" element={<EmptyChat />} />
        <Route path="/chats/:chatId" element={<Chat />} />
        <Route path="/newgroup" element={<NewGroup />} />
      </Routes>
    </section>
  );
}

export default ChatContainer;

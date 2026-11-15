import React from "react";
import { Route, Routes } from "react-router-dom";
import EmptyChat from "./chats/EmptyChat";
import Chat from "./chats/Chat";

function ChatContainer() {
  return (
    <section className="chats_container">
      <Routes>
        <Route path="/" element={<EmptyChat />} />
        <Route path="/:chatId" element={<Chat />} />
      </Routes>
    </section>
  );
}

export default ChatContainer;

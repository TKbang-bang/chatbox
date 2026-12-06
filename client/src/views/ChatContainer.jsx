import React from "react";
import { Route, Routes } from "react-router-dom";
import EmptyChat from "./chats/EmptyChat";
import Chat from "./chats/Chat";
import ChatAside from "../components/ChatAside";

import "../styles/views/chat_container.css";
import NewGroup from "./NewGroup";
import NotFound from "./NotFound";

function ChatContainer() {
  return (
    <section className="chat_container">
      <ChatAside />

      <Routes>
        {/* <Route path="/chats/" element={<EmptyChat />} />
        <Route path="/chats/:chatId" element={<Chat />} />
        <Route path="/newgroup" element={<NewGroup />} />

        <Route path="*" element={<NotFound />} /> */}

        <Route path="/" element={<EmptyChat />} />
        <Route path=":chatId" element={<Chat />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </section>
  );
}

export default ChatContainer;

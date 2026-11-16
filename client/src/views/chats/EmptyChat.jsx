import React, { useContext } from "react";
import { SocketContext } from "../../contexts/socket.context";

function EmptyChat() {
  return (
    <section className="empty_chat">
      <h1>Empty chat</h1>
    </section>
  );
}

export default EmptyChat;

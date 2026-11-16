import React from "react";
import { useParams } from "react-router-dom";

function Chat() {
  const { chatId } = useParams();

  return (
    <section className="chat">
      <h1>Chat</h1>
      <h2>{chatId}</h2>
    </section>
  );
}

export default Chat;

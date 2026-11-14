import React from "react";
import { useParams } from "react-router-dom";

function Chat() {
  const { chatId } = useParams();

  return (
    <div>
      <h1>Chat</h1>
      <h2>{chatId}</h2>
    </div>
  );
}

export default Chat;

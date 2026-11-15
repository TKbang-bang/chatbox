import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import EmptyChat from "./chats/EmptyChat";
import Chat from "./chats/Chat";
import { verifySession } from "../services/auth.service";
import SocketContextProvider from "../contexts/socket.context";

function Home() {
  const sVerify = async () => {
    try {
      const res = await verifySession();
      if (!res.success) throw new Error(res.message);

      return;
    } catch (error) {
      window.location = "/signin";
      return;
    }
  };

  useEffect(() => {
    sVerify();
  }, []);

  return (
    <SocketContextProvider>
      <main className="home">
        <button onClick={() => sVerify()}>Clic</button>

        <Routes>
          <Route path="/chats/" element={<EmptyChat />} />
          <Route path="/chats/:chatId" element={<Chat />} />
        </Routes>
      </main>
    </SocketContextProvider>
  );
}

export default Home;

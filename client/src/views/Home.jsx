import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { verifySession } from "../services/auth.service";
import SocketContextProvider from "../contexts/socket.context";
import "../styles/views/home.css";
import ChatContainer from "./ChatContainer";
import NavigationNav from "../components/Navigation";
import Discover from "./Discover";
import Profile from "./Profile";
import Requests from "./Requests";
import ProfileUpdate from "./ProfileUpdate";
import NotFound from "./NotFound";
import NewGroup from "./NewGroup";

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
        <NavigationNav />

        <Routes>
          {/* <Route path="*" element={<ChatContainer />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/update" element={<ProfileUpdate />} /> */}

          {/* <Route path="/" element={<ChatContainer />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/update" element={<ProfileUpdate />} />

          <Route path="*" element={<NotFound />} /> */}

          <Route path="/chats/*" element={<ChatContainer />} />
          <Route path="/newgroup" element={<NewGroup />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/update" element={<ProfileUpdate />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </SocketContextProvider>
  );
}

export default Home;

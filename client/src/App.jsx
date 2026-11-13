import React from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import axios from "axios";

import Welcome from "./views/Welcome";
import Signup from "./views/auth/Signup";
import Signin from "./views/auth/Signin";
import Chats from "./views/Chats";

axios.defaults.baseURL = import.meta.env.VITE_SERVER_URL;
axios.defaults.withCredentials = true;

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/chats" element={<Chats />} />
      </Routes>

      <Toaster position="top-center" richColors duration={2500} />
    </>
  );
}

export default App;

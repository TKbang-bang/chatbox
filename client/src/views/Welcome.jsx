import React from "react";
import { ChatBox } from "../svg/icons";
import "../styles/views/welcome.css";

function Welcome() {
  return (
    <main className="welcome">
      <a href="/" className="header first logo">
        <h1>
          <ChatBox />
          <span>ChatBox</span>
        </h1>
      </a>

      <div className="container">
        <h1 className="header first w">Welcome to ChatBox</h1>
        <h1 className="header second w2">Conversations that bring us closer</h1>
        <p>
          Connect, communicate and share moments with the people who matter.
          Everything you need to keep your conversations flowing, all in one
          place.
        </p>

        <div className="btns">
          <a href="/signup" className="text su">
            Sign Up
          </a>
          <span className="text">or</span>
          <a href="/signin" className="text si">
            Sign In
          </a>
        </div>
      </div>
    </main>
  );
}

export default Welcome;

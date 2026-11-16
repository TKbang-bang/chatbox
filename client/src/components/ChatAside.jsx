import React, { useState } from "react";
import "../styles/components/chat_aside.css";

import {
  CloseIcon,
  GetInChatIcon,
  GroupIcon,
  SearhIcon,
  UserIcon,
} from "../svg/icons";

import noUser from "../assets/no_user.png";
import { Link } from "react-router-dom";

function ChatAside() {
  const [value, setValue] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!value.trim()) return;

    setHasSearched(true);
  };

  const closeSearch = () => {
    setHasSearched(false);
  };

  return (
    <aside className="chat_aside">
      <div className="chat_aside_header">
        <h1 className="header first">Chats</h1>

        <div className="forum_search">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Search chat..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />

            <button type="submit">
              <SearhIcon />
            </button>
          </form>

          <div
            className={`forum_result ${hasSearched ? "shown" : ""}`}
            aria-hidden={!hasSearched}
          >
            <div className="forum_result_content">
              <button
                type="button"
                className="close_icon"
                onClick={closeSearch}
                tabIndex={hasSearched ? 0 : -1}
              >
                <CloseIcon />
              </button>

              <article>
                <img src={noUser} alt="User avatar" />

                <div className="info">
                  <h2 className="name">User Name</h2>
                  <p>username</p>
                </div>

                <span>
                  <UserIcon />
                </span>

                <Link to="/chats/dfasfasfsfaf" tabIndex={hasSearched ? 0 : -1}>
                  <GetInChatIcon />
                </Link>
              </article>

              <article>
                <img src={noUser} alt="User avatar" />

                <div className="info">
                  <h2 className="name">User Name</h2>
                  <p>username</p>
                </div>

                <span>
                  <UserIcon />
                </span>

                <Link to="/chats/dfasfasfsfaf" tabIndex={hasSearched ? 0 : -1}>
                  <GetInChatIcon />
                </Link>
              </article>

              <article>
                <img src={noUser} alt="User avatar" />

                <div className="info">
                  <h2 className="name">User Name</h2>
                  <p>username</p>
                </div>

                <span>
                  <UserIcon />
                </span>

                <Link to="/chats/dfasfasfsfaf" tabIndex={hasSearched ? 0 : -1}>
                  <GetInChatIcon />
                </Link>
              </article>

              <article>
                <img src={noUser} alt="User avatar" />

                <div className="info">
                  <h2 className="name">User Name</h2>
                  <p>username</p>
                </div>

                <span>
                  <GroupIcon />
                </span>

                <Link to="/chats/dfasfasfsfaf" tabIndex={hasSearched ? 0 : -1}>
                  <GetInChatIcon />
                </Link>
              </article>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default ChatAside;

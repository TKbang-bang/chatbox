import React, { useContext, useEffect, useState } from "react";
import "../styles/components/chat_aside.css";
import { Link, NavLink } from "react-router-dom";

import {
  ChatIcon,
  CloseIcon,
  DiscoverIcon,
  GetInChatIcon,
  GroupIcon,
  ImageIcon,
  PlusIcon,
  SearhIcon,
  UserIcon,
} from "../svg/icons";

import noUser from "../assets/no_user.png";
import { getChatsService_ } from "../services/chats.service";
import { toast } from "sonner";
import { SocketContext } from "../contexts/socket.context";

function ChatAside() {
  const [value, setValue] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const socket = useContext(SocketContext);

  const [data, setData] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!value.trim()) return;

    setHasSearched(true);
  };

  const closeSearch = () => {
    setHasSearched(false);
  };

  useEffect(() => {
    if (!socket) return;

    const handleServerMessage = (msg) => {
      setData((prev) => {
        const chatIndex = prev.findIndex((dt) => dt.chat_id === msg.chat_id);

        if (chatIndex === -1) return prev;

        const updatedChat = {
          ...prev[chatIndex],
          last_message: {
            id: msg.id,
            message_type: msg.message_type,
            media_type: msg.media_type,
            username: msg.username,
            content: msg.content,
            created_at: msg.created_at,
            date: msg.date,
            sender_id: msg.sender_id,
            is_me: msg.is_me,
          },
        };

        return [
          updatedChat,
          ...prev.filter((dt) => dt.chat_id !== msg.chat_id),
        ];
      });
    };

    socket.on("server_message", handleServerMessage);

    return () => {
      socket.off("server_message", handleServerMessage);
    };
  }, [socket]);

  useEffect(() => {
    const getChats = async () => {
      const res = await getChatsService_();
      if (!res.success) return toast.error(res.message);

      setData(res.data);
    };

    getChats();
  }, []);

  return (
    <aside className="chat_aside">
      <div className="chat_aside_header">
        <h1 className="header first">Chats</h1>

        {/* <div className="forum_search">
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
        </div> */}

        <NavLink to={"/newgroup"} className={"gc"}>
          <PlusIcon />
          <span>Create new group</span>
        </NavLink>
      </div>

      <div className="chats_found">
        {data?.length > 0 ? (
          <>
            {data?.map((dt) => (
              <>
                {dt.type == "user" && (
                  <NavLink
                    to={`/chats/${dt.chat_id}`}
                    className={"chat_article"}
                    key={dt.chat_id}
                  >
                    <img
                      src={
                        dt.user.avatar
                          ? `${import.meta.env.VITE_SERVER_URL}/uploads/images/${dt.user.avatar}`
                          : noUser
                      }
                      alt={dt.user.username}
                    />

                    <div className="info">
                      <h2 className="name">
                        {dt.user.firstname} {dt.user.lastname}
                      </h2>

                      <p className="last_message">
                        {dt.last_message.is_me && (
                          <span className="you">You: </span>
                        )}

                        {dt.last_message.media_type && (
                          <span className="spimg">
                            <ImageIcon />
                          </span>
                        )}
                        <span>{dt.last_message.content}</span>
                      </p>
                    </div>
                    <p className="time">{dt.last_message.date}</p>
                  </NavLink>
                )}

                {dt.type == "group" && (
                  <NavLink
                    to={`/chats/${dt.chat_id}`}
                    className={"chat_article"}
                    key={dt.chat_id}
                  >
                    <img
                      src={
                        dt.group.avatar
                          ? `${import.meta.env.VITE_SERVER_URL}/uploads/images/${dt.group.avatar}`
                          : noUser
                      }
                      alt={dt.group.name}
                    />

                    <div className="info">
                      <h2 className="name">{dt.group.name}</h2>

                      <p className="last_message">
                        {dt.last_message.is_me && (
                          <span className="you">You: </span>
                        )}
                        {!dt.last_message.is_me &&
                          dt.last_message.message_type != "system" && (
                            <span className="you">
                              {dt.last_message.username}:{" "}
                            </span>
                          )}

                        {dt.last_message.media_type && (
                          <span className="spimg">
                            <ImageIcon />
                          </span>
                        )}
                        <span>{dt.last_message.content}</span>
                      </p>
                    </div>
                    <p className="time">{dt.last_message.date}</p>
                  </NavLink>
                )}
              </>
            ))}
          </>
        ) : (
          <div className="no_chats" aria-labelledby="no-chats-title">
            <div className="no_chats_icon" aria-hidden="true">
              <ChatIcon />
            </div>
            <h2 id="no-chats-title">No conversations yet</h2>
            <p>Discover people and start a conversation to see it here.</p>
            <Link to="/discover?t=all" className="no_chats_link">
              <DiscoverIcon />
              <span>Discover people</span>
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}

export default ChatAside;

import React, { useContext, useEffect, useRef, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import "../../styles/views/chat.css";
import {
  ArrowLeft,
  BlockIcon,
  CloseIcon,
  ImageIcon,
  LeaveIcon,
  MoreIcon,
  SendIcon,
} from "../../svg/icons";
import noUser from "../../assets/no_user.png";
import { SocketContext } from "../../contexts/socket.context";
import { getUserInChatService_ } from "../../services/chats.service";
import { toast } from "sonner";
import ShowImage from "../../components/ShowImage";
import {
  blockUserService_,
  leaveGroupService_,
  unblockUserService_,
} from "../../services/activities.service";

function Chat() {
  const { chatId } = useParams();
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [chat, setChat] = useState([]);
  const [user, setUser] = useState({});
  const [group, setGroup] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);
  const socket = useContext(SocketContext);
  const scrollerRef = useRef(null);

  const handleChange = (e) => {
    if (e.target.files.length) {
      setFile(e.target.files[0]);
    }
  };

  const handleClose = () => {
    setFile(null);
    document.getElementById("file").value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message && !file) return;

    let data = {};
    file == null
      ? (data = { hasFile: false, message, chatId, type: chat.chat_type })
      : (data = {
          hasFile: true,
          file,
          message,
          chatId,
          fileName: file.name,
          type: chat.chat_type,
        });

    socket.emit("client_message", data);
    setMessage("");
    setFile(null);
    document.getElementById("file").value = "";
  };

  const handleBlock = async (userId) => {
    const result = await blockUserService_(userId);
    if (!result.success) return toast.error(result.message);

    window.location.reload();
  };

  const handleUnblock = async (userId) => {
    const result = await unblockUserService_(userId);
    if (!result.success) return toast.error(result.message);

    window.location.reload();
  };

  const handleLeaveGroup = async (groupId) => {
    const result = await leaveGroupService_(groupId);
    if (!result.success) return toast.error(result.message);

    window.location = "/chats";
  };

  useEffect(() => {
    if (!socket) return;

    const handleServerMessage = (msg) => {
      if (msg.chat_id !== chatId) return;

      setMessages((prev) => [...prev, msg]);
    };

    socket.on("server_message", handleServerMessage);

    return () => {
      socket.off("server_message", handleServerMessage);
    };
  }, [socket, chatId]);

  useEffect(() => {
    const getUser = async () => {
      const result = await getUserInChatService_(chatId);
      if (!result.success) return toast.error(result.message);

      if (result.data.user) {
        setUser(result.data.user);
        setGroup({});

        console.log({ dt: result.data.user });
      } else {
        setGroup(result.data.group);
        setUser({});
      }
      setChat(result.data.chat);
      setMessages(result.data.messages);

      // console.log({ msg: result.data.messages });
    };

    getUser();
  }, [chatId]);

  useEffect(() => {
    scrollerRef.current?.scrollIntoView({
      block: "end",
      inline: "nearest",
    });
  }, [messages]);

  return (
    <section className="chat active">
      <div className="chat_header">
        <NavLink to={"/chats"}>
          <ArrowLeft />
        </NavLink>

        {user?.id && (
          <>
            <div className="info">
              <img
                src={
                  user.avatar
                    ? `${import.meta.env.VITE_SERVER_URL}/uploads/images/${user.avatar}`
                    : noUser
                }
                alt="username"
              />
              <h2>
                {user.firstname} {user.lastname}
              </h2>
            </div>

            <button popoverTarget="menu">
              <MoreIcon />
            </button>

            <ul id="menu" popover="auto" className="menu">
              {!user?.has_blocked && (
                <li>
                  <button popoverTarget="rus">
                    Block <BlockIcon />
                  </button>
                </li>
              )}
              {user?.has_blocked && (
                <li>
                  <button onClick={() => handleUnblock(user?.id)}>
                    Unblock user
                  </button>
                </li>
              )}
            </ul>

            <div id="rus" popover="auto" className="rus">
              <h2>
                Block {user.firstname} {user.lastname}
              </h2>
              <p>
                You will no longer be able to communicate with this user until
                you unblock the user.
              </p>

              <div className="actions">
                <button
                  className="cancel"
                  popoverTarget="rus"
                  popoverTargetAction="hide"
                >
                  Cancel
                </button>

                <button className="b" onClick={() => handleBlock(user.id)}>
                  Block
                </button>
              </div>
            </div>
          </>
        )}
        {group?.id && (
          <>
            <div className="info">
              <img
                src={
                  group.avatar
                    ? `${import.meta.env.VITE_SERVER_URL}/uploads/images/${group.avatar}`
                    : noUser
                }
                alt={group.name}
              />
              <h2>{group.name}</h2>
            </div>

            <button popoverTarget="menu">
              <MoreIcon />
            </button>

            <ul id="menu" popover="auto" className="menu">
              <li>
                <button popoverTarget="rus">
                  Leave <LeaveIcon />
                </button>
              </li>
            </ul>

            <div id="rus" popover="auto" className="rus">
              <h2>Leave {group?.name}</h2>
              <p>
                You will no longer be part of this community until you join
                again.
              </p>

              <div className="actions">
                <button
                  className="cancel"
                  popoverTarget="rus"
                  popoverTargetAction="hide"
                >
                  Cancel
                </button>

                <button
                  className="b"
                  popoverTarget="rus"
                  popoverTargetAction="hide"
                  onClick={() => handleLeaveGroup(group?.id)}
                >
                  Leave
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="messages_container">
        {chat?.chat_type == "group" ? (
          <>
            {messages.map((msg) => {
              return (
                <article
                  className={`message_container ${msg?.is_me && "me"} ${msg?.message_type == "system" && "system"}`}
                  key={msg.id}
                >
                  {msg.message_type != "system" && (
                    <>
                      {!msg.is_me && (
                        <img
                          src={
                            msg?.avatar
                              ? `${import.meta.env.VITE_SERVER_URL}/uploads/images/${msg?.avatar}`
                              : noUser
                          }
                          alt={msg?.username}
                        />
                      )}
                    </>
                  )}

                  <div className="message">
                    {msg.message_type != "system" && <h3>{msg?.username}</h3>}
                    <p className="content">{msg?.content}</p>
                    {msg.media_type && (
                      <>
                        {msg.media_type == "image" && (
                          <img
                            className="img"
                            onClick={() => setSelectedImage(msg.media_url)}
                            src={`${import.meta.env.VITE_SERVER_URL}/uploads/images/${msg.media_url}`}
                            alt=""
                          />
                        )}
                      </>
                    )}
                    <p className="date">{msg?.date}</p>
                  </div>
                </article>
              );
            })}
          </>
        ) : (
          <>
            {messages?.map((msg) => {
              return (
                <article
                  className={`message_container ${msg?.is_me && "me"} ${msg?.message_type == "system" && "system"}`}
                  key={msg.id}
                >
                  <div className="message">
                    <p className="content">{msg?.content}</p>
                    {msg.media_type && (
                      <>
                        {msg.media_type == "image" && (
                          <img
                            className="img"
                            onClick={() => setSelectedImage(msg.media_url)}
                            src={`${import.meta.env.VITE_SERVER_URL}/uploads/images/${msg.media_url}`}
                            alt=""
                          />
                        )}
                      </>
                    )}
                    <p className="date">{msg?.date}</p>
                  </div>
                </article>
              );
            })}
          </>
        )}

        <div ref={scrollerRef} className="scroller"></div>
        {selectedImage && (
          <ShowImage url={selectedImage} close={() => setSelectedImage(null)} />
        )}
      </div>

      {!user?.has_blocked && !user?.has_user_blocked_me && (
        <div className="form_container">
          <form onSubmit={handleSubmit}>
            {file && (
              <div className="file_container">
                <img src={URL.createObjectURL(file)} alt="file" />
                <button type="button" onClick={handleClose}>
                  <CloseIcon />
                </button>
              </div>
            )}

            <input
              type="file"
              id="file"
              className="file"
              onChange={handleChange}
            />

            <label htmlFor="file">
              <ImageIcon />
            </label>

            <input
              type="text"
              placeholder="Send a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit">
              <SendIcon />
            </button>
          </form>
        </div>
      )}
    </section>
  );
}

export default Chat;

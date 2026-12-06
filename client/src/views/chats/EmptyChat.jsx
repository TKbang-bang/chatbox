import { Link } from "react-router-dom";
import { ChatIcon, DiscoverIcon } from "../../svg/icons";

import "../../styles/views/empty_chat.css";

function EmptyChat() {
  return (
    <section className="empty_chat" aria-labelledby="empty-chat-title">
      <div className="empty_chat_content">
        <div className="empty_chat_illustration" aria-hidden="true">
          <span className="empty_chat_spark empty_chat_spark_one" />
          <span className="empty_chat_spark empty_chat_spark_two" />
          <div className="empty_chat_icon">
            <ChatIcon />
          </div>
        </div>

        <p className="empty_chat_eyebrow">YOUR CHATBOX</p>
        <h1 id="empty-chat-title">Ready for a conversation?</h1>
        <p className="empty_chat_description">
          Choose a chat from your inbox, or discover people to start a new one.
        </p>

        <Link className="empty_chat_discover" to="/discover?t=all">
          <DiscoverIcon />
          <span>Discover people</span>
        </Link>

        <p className="empty_chat_hint">
          Your conversations will be waiting for you here.
        </p>
      </div>
    </section>
  );
}

export default EmptyChat;

import { useEffect, useState } from "react";
import style from "./leftPanel.module.css";
import { useConvoContext } from "../../../context/ConversationContext";
import { useInfo } from "../../../context/InfoContext";
import { useAuth } from "../../../context/AuthContext";
import { useStomp } from "../../../context/StompContext";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function LeftPanel() {
  const { conversations, setAll, setActiveConversation } = useConvoContext();
  const { showInfo } = useInfo();
  const { user } = useAuth();
  const { markAsRead } = useStomp();

  useEffect(() => {
    async function getConvos() {
      try {
        const response = await fetch(`${baseUrl}/api/conversation/getAll`, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || `Error: ${response.status}`);
        }
        console.log(data?.conversations[0].participants);
        setAll(data.conversations);
        showInfo({ type: "x", message: "Welcome!" });
      } catch (error) {
        showInfo({ type: "error", message: error.message });
      }
    }

    getConvos();
  }, []);

  console.log("All convos:");
  console.log(conversations);

  function handleConversationBoxClicked(c) {
    setActiveConversation(c);
    markAsRead("/app/read", c.id);
  }

  return (
    <div className={style.panel}>
      <div aria-label="current user information" className={style.userStripe}>
        {user.username}
      </div>

      {conversations.map((c) => {
        return (
          <AvatarBox
            onClick={() => handleConversationBoxClicked(c)}
            key={c.id}
            name={c.title}
            lastMessage={c.lastMessage}
            unreadCount={c.unreadCount}
          />
        );
      })}
    </div>
  );
}

function AvatarBox({ name, lastMessage, onClick, unreadCount }) {
  return (
    <div onClick={onClick} className={style.avatarBox}>
      <div className={style.avatarDesc}>
        <p className={style.name}>{name}</p>
        <p className={style.lastMessage}>{lastMessage}</p>
      </div>
      {unreadCount > 0 && (
        <div aria-label="Unread messages" className={style.unreadBubble}>
          {unreadCount}
        </div>
      )}
    </div>
  );
}

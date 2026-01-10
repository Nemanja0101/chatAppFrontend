import { useEffect, useState } from "react";
import style from "./leftPanel.module.css";
import { useConvoContext } from "../../../context/ConversationContext";
const baseUrl = import.meta.env.VITE_APP_URL;

export default function LeftPanel() {
  const { conversations, setAll } = useConvoContext();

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
        setAll(data);
      } catch (error) {
        showInfo({ type: "error", message: error.message });
      }
    }
  }, []);

  return (
    <div className={style.panel}>
      {conversations.map((c) => {
        return (
          <AvatarBox key={c.title} name={c.title} lastMessage={c.lastMessage} />
        );
      })}
    </div>
  );
}

function AvatarBox({ name, lastMessage }) {
  return (
    <div className={style.avatarBox}>
      <div className={style.avatarDesc}>
        <p className={style.name}>{name}</p>
        <p className={style.lastMessage}>{lastMessage}</p>
      </div>
    </div>
  );
}

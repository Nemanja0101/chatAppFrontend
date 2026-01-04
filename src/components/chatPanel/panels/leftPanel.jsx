import { useEffect, useState } from "react";
import style from "./leftPanel.module.css";
const baseUrl = import.meta.env.VITE_APP_URL;

export default function LeftPanel() {
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    async function getConvos() {
      try {
        const response = await fetch(`${baseUrl}/api/conversation/getAll`, {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) {
          let errData = await response.json().catch(() => {});
          throw new Error(errData.message || `Error: ${response.status}`);
        }

        const data = await response.json();

        console.log("ALL CONVERSATIONS FOR A USER: ", data);
        setConversations(data);
      } catch (error) {
        console.log(error);
      }
    }
  }, []);

  return (
    <div className={style.panel}>
      {conversations.map((c) => {
        return <AvatarBox name={c.title} lastMessage={c.lastMessage} />;
      })}
      <AvatarBox />
      <AvatarBox />
      <AvatarBox />
    </div>
  );
}

function AvatarBox({ name, lastMessage }) {
  return (
    <div className={style.avatarBox}>
      <div className={style.avatarDesc}>
        <p className={style.name}>Person name</p>
        <p className={style.lastMessage}>Last text from them...</p>
      </div>
    </div>
  );
}

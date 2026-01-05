import { useState } from "react";

import { useStomp } from "../../../context/StompContext";
import { useAuth } from "../../../context/AuthContext";

import style from "./rightPanel.module.css";

export default function RightPanel() {
  const { connected, sendMessage } = useStomp();
  const { user } = useAuth();

  const [message, setMessage] = useState("");

  const handleSend = () => {
    //HARDCODED FOR TESTING::
    if (connected) {
      message.trim() != "" &&
        sendMessage("/app/chat", {
          from: user.username,
          to: "User One",
          text: message,
        });
    } else {
      alert("You are not connected to the chat, try logging in again");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  function handleMessageChange(e) {
    setMessage(e.target.value);
  }

  return (
    <section aria-label="chat box display" className={style.chatContainer}>
      <div className={style.chatBoxWrap} aria-label="box for sending messages">
        <input
          aria-label="Input for sending a message to the selected user"
          type="text"
          placeholder="Type a message..."
          className={style.chatInput}
          onChange={handleMessageChange}
          onKeyDown={handleKeyDown}
        />

        <button className={style.sendBtn} onClick={handleSend}>
          SEND
        </button>
      </div>
    </section>
  );
}

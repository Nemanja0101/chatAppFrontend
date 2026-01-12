import { useEffect, useState } from "react";

import { useStomp } from "../../../context/StompContext";
import { useAuth } from "../../../context/AuthContext";
import { useInfo } from "../../../context/InfoContext";
import { useConvoContext } from "../../../context/ConversationContext";

import style from "./rightPanel.module.css";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function RightPanel() {
  const { connected, sendMessage } = useStomp();
  const { currentActiveConversation, registerActiveConversationHandler } =
    useConvoContext();
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    registerActiveConversationHandler(setMessages);
  }, []);

  const handleSend = () => {
    //HARDCODED FOR TESTING::
    if (connected) {
      message.trim() != "" &&
        sendMessage("/app/chat", {
          conversationId: currentActiveConversation.id,
          content: message,
        });
      setMessage("");
    } else {
      alert("You are not connected to the chat, try logging in again");
    }

    reFetchMessages();
  };

  async function reFetchMessages() {
    try {
      const url = `${baseUrl}/api/messages/allMessages?conversationId=${currentActiveConversation.id}`;
      let response = await fetch(url, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Error: ${response.status}`);
      }

      setMessages(data.messages);
    } catch (error) {
      showInfo({ type: "error", message: err.message });
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  function handleMessageChange(e) {
    setMessage(e.target.value);
  }

  console.log(messages);
  return (
    <section aria-label="chat box display" className={style.chatContainer}>
      <section aria-label="Chat panel" className={style.chatBox}>
        {messages.map((msg) => {
          const isMine = msg.from === user.username;
          const time = new Date(msg.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          return (
            <div
              key={msg.messageId}
              className={`${style.messageBubble} ${
                isMine ? style.mine : style.theirs
              }`}
            >
              <p className={style.messageContent}>{msg.content}</p>
              <span className={style.messageTime}>{time}</span>
            </div>
          );
        })}
      </section>

      <div className={style.inputWrap} aria-label="box for sending messages">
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

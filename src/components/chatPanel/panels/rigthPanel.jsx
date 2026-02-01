import { useEffect, useState, useRef } from "react";

import { useStomp } from "../../../context/StompContext";
import { useAuth } from "../../../context/AuthContext";
import { useConvoContext } from "../../../context/ConversationContext";

import style from "./rightPanel.module.css";
import { useInfo } from "../../../context/InfoContext";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function RightPanel() {
  const { connected, sendMessage } = useStomp();
  const { currentActiveConversation, registerActiveConversationHandler } =
    useConvoContext();
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const { user } = useAuth();
  const { showInfo } = useInfo();

  const lastMessageRef = useRef(null);

  useEffect(() => {
    registerActiveConversationHandler(setMessages);
  }, []);

  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  useEffect(() => {
    if (
      currentActiveConversation === null ||
      currentActiveConversation === undefined
    ) {
      return;
    }
    reFetchMessages();
  }, [currentActiveConversation]);

  const handleSend = () => {
    // implement a probable Message
    const randomId = crypto.randomUUID();
    const currentTimestamp = new Date().toISOString();

    const probableMessage = {
      tempId: randomId,
      content: message,
      conversationId: currentActiveConversation.id,
      from: user.username, // <- used only to show the UI bubble
      timestamp: currentTimestamp, // <- same
      status: "sending",
    };

    const destination = currentActiveConversation.group
      ? "/app/group"
      : "/app/chat";

    setMessages((prev) => [...prev, probableMessage]);

    if (
      connected &&
      currentActiveConversation.id != null &&
      currentActiveConversation.id != undefined
    ) {
      message.trim() != "" && sendMessage(destination, probableMessage);
      setMessage("");
    } else {
      alert("You are not connected to the chat, try logging in again");
    }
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
      showInfo({ type: "error", message: error.message });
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
  return (
    <section aria-label="chat box display" className={style.chatContainer}>
      <section aria-label="Chat panel" className={style.chatBox}>
        {messages.map((msg, index) => {
          const isLast = index === messages.length - 1;
          const isMine = msg.from === user.username;
          const time = new Date(msg.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          return (
            <div
              key={msg.messageId || msg.tempId}
              ref={isLast ? lastMessageRef : null}
              className={`${style.messageBubble} ${
                isMine ? style.mine : style.theirs
              }`}
            >
              <p className={style.messageFrom}>{msg.from}</p>
              <p className={style.messageContent}>{msg.content}</p>
              <div className={style.messageMeta}>
                <span className={style.messageTime}>{time}</span>
                <span className={style.messageStatus}>
                  {msg.status === "sending" ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="lucide lucide-check-check-icon lucide-check-check"
                    >
                      <path d="M18 6 7 17l-5-5" />
                      <path d="m22 10-7.5 7.5L13 16" />
                    </svg>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {currentActiveConversation && (
        <div className={style.inputWrap} aria-label="box for sending messages">
          <input
            aria-label="Input for sending a message to the selected user"
            type="text"
            placeholder="Type a message..."
            className={style.chatInput}
            onChange={handleMessageChange}
            onKeyDown={handleKeyDown}
            value={message}
          />

          <button className={style.sendBtn} onClick={handleSend}>
            SEND
          </button>
        </div>
      )}
    </section>
  );
}

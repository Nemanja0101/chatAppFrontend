import { useEffect, useState, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { useStomp } from "../../context/StompContext";
import Toolbar from "./toolbar/Toolbar";
import style from "./chatPanel.module.css";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function ChatPanel() {
  const { connected, sendMessage } = useStomp();

  const [friends, setFriends] = useState([]);

  useEffect(() => {
    fetch(`${baseUrl}/api/v1/friends/myFriends`, {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.content)) {
          setFriends((prev) => {
            [...prev, ...data.content];
          });
        }
        console.log("friends: ");
        console.log(data[0]);
      });
  }, []);

  const { user } = useAuth();

  return (
    <div className={style.chatPanelWrap}>
      <Toolbar />
      <LeftPanel />
      <RightPanel />
    </div>
  );
}

function LeftPanel() {
  // implement fetching of friends from the database

  return (
    <div className="leftPanel flex flex-col gap-6">
      <AvatarBox />
      <AvatarBox />
      <AvatarBox />
      <AvatarBox />
      <AvatarBox />
    </div>
  );
}

function AvatarBox() {
  return (
    <div className="avatarBox flex gap-4 bg-bgStandout rounded-md py-2 px-4">
      <div className="avatarPhoto flex items-center justify-center flex-1">
        <img src="" alt="Photo" className="bg-black rounded-[50%] size-12" />
      </div>
      <div className="avatarDesc flex flex-col flex-4 align-start justify-center">
        <p>Person name</p>
        <p>Last text from them...</p>
      </div>
    </div>
  );
}

function RightPanel() {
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
    <div className="flex-1 h-full flex flex-col justify-end pb-6 px-4">
      <div className="w-full max-w-4xl mx-auto relative">
        <input
          type="text"
          placeholder="Type a message..."
          className="
            w-full h-13 pl-6 pr-24 
            bg-white/5 text-white placeholder-white/40
            border border-white/10 rounded-2xl
            outline-none
            focus:border-white/30 focus:bg-white/10
            transition-all duration-200 ease-in-out
            shadow-lg"
          onChange={handleMessageChange}
          onKeyDown={handleKeyDown}
        />

        <button
          className="
            absolute right-2 top-1/2 -translate-y-1/2
            bg-transparent hover:bg-bgVia
            text-textPrimary font-medium text-sm
            px-6 py-2.5 rounded-xl
            transition-all hover:scale-105 active:scale-95
            "
          onClick={handleSend}
        >
          SEND
        </button>
      </div>
    </div>
  );
}

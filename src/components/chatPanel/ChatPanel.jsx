import { useEffect, useState, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { useStomp } from "../../context/StompContext";
import Toolbar from "./toolbar/Toolbar";
import style from "./chatPanel.module.css";
import LeftPanel from "./panels/leftPanel";
import RightPanel from "./panels/rigthPanel";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function ChatPanel() {
  const [errorBox, setErrorBox] = useState(false);
  const [errorArray, setErrorArray] = useState([]);
  const { connected, sendMessage } = useStomp();

  const [friends, setFriends] = useState([]);

  //come back here

  function toggleErrorBox() {
    setErrorBox(!errorBox);
  }

  function removeFromErrorArray(errorBox) {}

  function addToErrorArray(errorBox) {
    setErrorArray((prev) => {
      return [...prev, errorBox];
    });
  }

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
      <Toolbar onError={toggleErrorBox} />
      <LeftPanel onError={toggleErrorBox} />
      <RightPanel onError={toggleErrorBox} />
    </div>
  );
}

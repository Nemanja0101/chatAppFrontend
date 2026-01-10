import { useEffect, useState } from "react";
import style from "./flWindow.module.css";
import { useInfo } from "../../../context/InfoContext";
import { useConvoContext } from "../../../context/ConversationContext";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function FriendListWindow({ isToggled, toggleWindow }) {
  const [friendsList, setFriendsList] = useState([]);

  const { showInfo } = useInfo();
  const { addConversation } = useConvoContext();

  useEffect(() => {
    async function getFriends() {
      try {
        const url = `${baseUrl}/api/v1/friends/myFriends`;
        let response = await fetch(url, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || `Error: ${response.status}`);
        }

        setFriendsList(data);
        data.message &&
          showInfo({ type: "confirmation", message: data.message });
      } catch (error) {
        showInfo({ type: "error", message: err.message });
      }
    }

    getFriends();
  }, []);

  async function startConversation(username) {
    try {
      const url = `${baseUrl}/api/conversation/startConversation`;

      let response = await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ friendName: username }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `Error: ${response.status}`);
      }

      data.message
        ? showInfo({ type: "confirmation", message: data.message })
        : showInfo({ type: "confirmation", message: "Conversation started" });
      addConversation(data);
    } catch (error) {
      showInfo({ type: "error", message: error.message });
    }
  }

  return (
    <div className={style.overlay}>
      <div className={style.flBox}>
        {/* <h1 className={style.heading}>Friends list</h1> */}

        <ul className={style.resultsWrap}>
          {friendsList?.length == 0 ? (
            <li className={style.subheading}>No friends found</li>
          ) : (
            friendsList.map((friend) => {
              return (
                <li className={style.result} key={friend.username}>
                  {friend.username}
                  <button
                    onClick={() => startConversation(friend.username)}
                    className={style.sideBtn}
                  >
                    chat
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <button
          className={style.closeBtn}
          onClick={() => toggleWindow(!isToggled)}
        >
          Close
        </button>
      </div>
    </div>
  );
}

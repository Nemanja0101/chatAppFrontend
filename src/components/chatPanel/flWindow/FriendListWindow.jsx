import { useEffect, useState } from "react";
import style from "./flWindow.module.css";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function FriendListWindow({ isToggled, toggleWindow }) {
  const [friendsList, setFriendsList] = useState([]);

  useEffect(() => {
    async function getFriends() {
      try {
        const url = `${baseUrl}/api/v1/friends/myFriends`;
        let response = await fetch(url, {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => {});
          throw new Error(errData.message || `Error: ${response.status}`);
        }

        const data = await response.json();

        setFriendsList(data);
      } catch (error) {
        console.error(error);
      }
    }
  });

  return (
    <div className={style.overlay}>
      <div className={style.flBox}>
        <h1 className={style.heading}>Friends list</h1>

        <ul className={style.resultsWrap}>
          {friendsList?.length == 0 ? (
            <li className={style.subheading}>No friends found</li>
          ) : (
            friendsList.map((friend) => {
              return (
                <li className={style.result} key={friend.username}>
                  {friend.username}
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

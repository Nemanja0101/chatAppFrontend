import { useState } from "react";
import FriendRequestsWindow from "../frWindow/FriendRequestWindow";
import FriendSearchWindow from "../fsWindow/FriendSearchWindow";
import FriendListWindow from "../flWindow/FriendListWindow";
import { UserRoundPlus, ArrowLeftRight, Users } from "lucide-react";
import style from "./toolbar.module.css";

export default function Toolbar({ addConversation }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [friendRequestTabOpen, setFriendRequestTabOpen] = useState(false);
  const [friendsList, setFriendsListOpen] = useState(false);

  return (
    <>
      <section className={style.toolbox}>
        <button
          className={style.btn}
          onClick={() => setSearchOpen(!searchOpen)}
        >
          <svg
            className={style.compColor}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-user-round-plus-icon lucide-user-round-plus"
          >
            <path d="M2 21a8 8 0 0 1 13.292-6" />
            <circle cx="10" cy="8" r="5" />
            <path d="M19 16v6" />
            <path d="M22 19h-6" />
          </svg>
        </button>

        <button
          className={style.btn}
          onClick={() => setFriendRequestTabOpen(!friendRequestTabOpen)}
        >
          <svg
            className={style.compColor}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-arrow-left-right-icon lucide-arrow-left-right"
          >
            <path d="M8 3 4 7l4 4" />
            <path d="M4 7h16" />
            <path d="m16 21 4-4-4-4" />
            <path d="M20 17H4" />
          </svg>
        </button>

        <button
          className={style.btn}
          onClick={() => setFriendsListOpen(!friendsList)}
        >
          <svg
            className={style.compColor}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-users-icon lucide-users"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <path d="M16 3.128a4 4 0 0 1 0 7.744" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <circle cx="9" cy="7" r="4" />
          </svg>
        </button>
      </section>
      {searchOpen && (
        <FriendSearchWindow
          isToggled={searchOpen}
          toggleWindow={setSearchOpen}
        />
      )}
      {friendRequestTabOpen && (
        <FriendRequestsWindow
          isToggled={friendRequestTabOpen}
          toggleWindow={setFriendRequestTabOpen}
        />
      )}
      {friendsList && (
        <FriendListWindow
          isToggled={friendsList}
          toggleWindow={setFriendsListOpen}
        />
      )}
    </>
  );
}

import { useState } from "react";
import FriendRequestsWindow from "../frWindow/FriendRequestWindow";
import FriendSearchWindow from "../fsWindow/FriendSearchWindow";
import FriendListWindow from "../flWindow/FriendListWindow";
import LogoutWindow from "../logoutWindow/LogoutWindow";
import { LogOut, UserRoundPlus, ArrowLeftRight, Users } from "lucide-react";
import style from "./toolbar.module.css";

export default function Toolbar({ addConversation }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [friendRequestTabOpen, setFriendRequestTabOpen] = useState(false);
  const [friendsList, setFriendsListOpen] = useState(false);
  const [logoutWindow, setLogoutWindow] = useState(false);

  return (
    <>
      <section className={style.toolbox}>
        <section
          aria-label="commands for interacting with users"
          className={style.friendsControls}
        >
          <button
            className={style.btn}
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <UserRoundPlus />
          </button>

          <button
            className={style.btn}
            onClick={() => setFriendRequestTabOpen(!friendRequestTabOpen)}
          >
            <ArrowLeftRight />
          </button>

          <button
            className={style.btn}
            onClick={() => setFriendsListOpen(!friendsList)}
          >
            <Users />
          </button>
        </section>

        <button className={style.btn} onClick={() => setLogoutWindow(true)}>
          <LogOut />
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
      {logoutWindow && (
        <LogoutWindow isToggled={logoutWindow} toggleWindow={setLogoutWindow} />
      )}
    </>
  );
}

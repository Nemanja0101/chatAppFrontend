import { useState } from "react";
import FriendRequestsWindow from "../windows/frWindow/FriendRequestWindow";
import FriendSearchWindow from "../windows/fsWindow/FriendSearchWindow";
import FriendListWindow from "../windows/flWindow/FriendListWindow";
import LogoutWindow from "../logoutWindow/LogoutWindow";
import GroupWindow from "../windows/groupWindow/GroupWindow";
import {
  LogOut,
  UserRoundPlus,
  ArrowLeftRight,
  Users,
  UserRoundSearch,
} from "lucide-react";
import style from "./toolbar.module.css";

export default function Toolbar({ addConversation }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [friendRequestTabOpen, setFriendRequestTabOpen] = useState(false);
  const [friendsList, setFriendsListOpen] = useState(false);
  const [logoutWindow, setLogoutWindow] = useState(false);
  const [createGroupWindow, setGroupWindowOpen] = useState(false);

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
            <UserRoundSearch />
          </button>

          <button
            className={style.btn}
            onClick={() => setGroupWindowOpen(!createGroupWindow)}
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
      {createGroupWindow && (
        <GroupWindow
          isToggled={GroupWindow}
          toggleWindow={setGroupWindowOpen}
        />
      )}
    </>
  );
}

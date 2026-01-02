import { useState } from "react";
import FriendRequestsWindow from "../frWindow/FriendRequestWindow";
import FriendSearchWindow from "../fsWindow/FriendSearchWindow";
import FriendListWindow from "../flWindow/FriendListWindow";
import { UserRoundPlus, ArrowLeftRight, Users } from "lucide-react";
import style from "./toolbar.module.css";

export default function Toolbar() {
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
          <UserRoundPlus size={28} className={style.compColor} />
        </button>

        <button
          className={style.btn}
          onClick={() => setFriendRequestTabOpen(!friendRequestTabOpen)}
        >
          <ArrowLeftRight size={28} className={style.compColor} />
        </button>

        <button
          className={style.btn}
          onClick={() => setFriendsListOpen(!friendsList)}
        >
          <Users size={28} className={style.compColor} />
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

const baseUrl = import.meta.env.VITE_APP_URL;

import { useNavigate } from "react-router-dom";
import style from "./logoutwindow.module.css";
import { useAuth } from "../../../context/AuthContext";
import { useInfo } from "../../../context/InfoContext";
import { useConvoContext } from "../../../context/ConversationContext";
import { useStomp } from "../../../context/StompContext";
import { useFriends } from "../../../context/FriendsContext";

export default function LogoutWindow({ isToggled, toggleWindow }) {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const { showInfo } = useInfo();
  const { setConversations, setActiveConversation } = useConvoContext();
  const { disconnect } = useStomp();
  const { setFriends } = useFriends();

  async function handleLogout() {
    try {
      const response = await fetch(`${baseUrl}/api/v1/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      // TODO: clear client state, redirect, etc.
      setUser(null);
      disconnect();
      setConversations([]);
      setActiveConversation(null);
      setFriends([]);
      navigate("/");
    } catch (error) {
      showInfo({ type: "error", message: error.message });
    }
  }

  return (
    <div className={style.overlay}>
      <section
        className={style.logoutBox}
        aria-label="Tab for confirming logout"
      >
        <h2 className={style.heading}>Log out</h2>
        <p>Are you sure you want to log out?</p>

        <div className={style.actions}>
          <button className={style.confirmBtn} onClick={handleLogout}>
            Yes
          </button>

          <button
            className={style.cancelBtn}
            onClick={() => toggleWindow(!isToggled)}
          >
            No
          </button>
        </div>
      </section>
    </div>
  );
}

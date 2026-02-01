import { useEffect, useState } from "react";
import style from "./groupWindow.module.css";
import { useInfo } from "../../../../context/InfoContext";
import { useFriends } from "../../../../context/FriendsContext";
import { useConvoContext } from "../../../../context/ConversationContext";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function GroupWindow({ isToggled, toggleWindow }) {
  const { showInfo } = useInfo();
  const { getFriends, friends } = useFriends();
  const { addConversation } = useConvoContext();

  const [groupName, setGroupName] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);

  useEffect(() => {
    try {
      getFriends();
    } catch (error) {
      showInfo({ type: "error", message: error.message });
    }
  }, [getFriends, showInfo]);

  function toggleUser(user) {
    setSelectedUsers((prev) =>
      prev.some((id) => id === user.id)
        ? prev.filter((id) => id !== user.id)
        : [...prev, user.id],
    );
  }

  async function createGroup() {
    if (!groupName.trim()) {
      showInfo({ type: "error", message: "Group name is required" });
      return;
    }

    if (selectedUsers.length < 2) {
      showInfo({ type: "error", message: "Select at least two friends" });
      return;
    }

    try {
      // TODO: POST groupName + selectedUsers to backend
      console.log("Creating group:", groupName, selectedUsers);

      const response = await fetch(`${baseUrl}/api/conversation/createGroup`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          groupName: groupName,
          participantUUIDs: selectedUsers,
        }),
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

  console.log(selectedUsers);

  return (
    <div className={style.overlay}>
      <div className={style.groupBox}>
        <h2 className={style.heading}>Create Group</h2>

        <input
          className={style.input}
          type="text"
          placeholder="Group name"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
        />

        <div className={style.usersBox}>
          {friends.length === 0 ? (
            <p className={style.subheading}>No friends available</p>
          ) : (
            friends.map((user) => (
              <div
                key={user.id}
                className={`${style.userRow} ${
                  selectedUsers.some((id) => id === user.id)
                    ? style.selected
                    : ""
                }`}
                onClick={() => toggleUser(user)}
              >
                {user.username}
              </div>
            ))
          )}
        </div>

        <div className={style.actions}>
          <button className={style.primaryBtn} onClick={createGroup}>
            Create
          </button>
          <button
            className={style.closeBtn}
            onClick={() => toggleWindow(!isToggled)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import style from "./leftPanel.module.css";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function LeftPanel() {
  const [conversation, setConversations] = useState([]);

  useEffect(() => {
    async function getConvos() {
      try {
        const response = await fetch(`${baseUrl}/api/conversation/getAll`, {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) {
          let errData = await response.json().catch(() => {});
          throw new Error(errData.message || `Error: ${response.status}`);
        }

        const data = await response.json();

        console.log("ALL CONVERSATIONS FOR A USER: ", data);
      } catch (error) {
        console.log(error);
      }
    }
  }, []);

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

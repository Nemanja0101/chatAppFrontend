import Toolbar from "./toolbar/Toolbar";
import style from "./chatPanel.module.css";
import LeftPanel from "./panels/leftPanel";
import RightPanel from "./panels/rigthPanel";
import { FriendsProvider } from "../../context/FriendsContext";
const baseUrl = import.meta.env.VITE_APP_URL;

export default function ChatPanel() {
  // const { showInfo } = useInfo();

  // useEffect(() => {
  //   showInfo({ type: "confirmation", message: "this is a conf message" });
  //   showInfo({ type: "error", message: "this is a error message" });
  // }, []);

  return (
    <FriendsProvider>
      <div className={style.chatPanelWrap}>
        <Toolbar />
        <LeftPanel />
        <RightPanel />
      </div>
    </FriendsProvider>
  );
}

import { useEffect, useState, useRef } from "react";
import Toolbar from "./toolbar/Toolbar";
import style from "./chatPanel.module.css";
import LeftPanel from "./panels/leftPanel";
import RightPanel from "./panels/rigthPanel";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function ChatPanel() {
  return (
    <div className={style.chatPanelWrap}>
      <Toolbar
        onError={(msg) => {
          addToErrorArray(msg);
          setErrorBoxVisible(true);
        }}
      />
      <LeftPanel
        onError={(msg) => {
          addToErrorArray(msg);
          setErrorBoxVisible(true);
        }}
      />
      <RightPanel
        onError={(msg) => {
          addToErrorArray(msg);
          setErrorBoxVisible(true);
        }}
      />
    </div>
  );
}

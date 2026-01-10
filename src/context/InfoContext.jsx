import { createContext, useContext, useState } from "react";

const InfoContext = createContext(null);

//array of objects -> {type: error/confirmation/general info* message: msg,}

export default function InformationProvider({ children }) {
  const [infoBoxVisible, setInfoBoxVisible] = useState(false);
  const [infoArray, setInfoArray] = useState([]);

  function showInfo(message) {
    setInfoArray((prev) => [...prev, message]);
    setInfoBoxVisible(true);
  }

  function removeInfo(index) {
    setInfoArray((prev) => {
      const next = prev.filter((_, i) => i !== index);
      if (next.length === 0) setInfoBoxVisible(false);
      return next;
    });
  }

  function clearInfo() {
    setInfoArray([]);
    setInfoBoxVisible(false);
  }

  return (
    <InfoContext
      value={{
        showInfo,
        removeInfo,
        clearInfo,
        infoBoxVisible,
        infoArray,
      }}
    >
      {children}
    </InfoContext>
  );
}

export function useInfo() {
  const ctx = useContext(InfoContext);
  if (!ctx) throw new Error("useInfo must be used inside InformationProvider");
  return ctx;
}

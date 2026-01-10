import { useEffect } from "react";
import { useInfo } from "../../../../context/InfoContext";
import style from "./infobox.module.css";

export default function InformationRenderer() {
  const { infoBoxVisible, infoArray, removeInfo } = useInfo();

  if (!infoBoxVisible) return null;

  return (
    <div className={style.infoContainer}>
      {infoArray.map((info, index) => {
        return (
          <InfoBox
            key={index}
            message={info.message}
            onClose={() => removeInfo(index)}
            type={info.type}
          />
        );
      })}
    </div>
  );
}

function InfoBox({ message, onClose, type }) {
  useEffect(() => {
    const timeoutId = setTimeout(onClose, 2000);
    return () => clearTimeout(timeoutId);
  }, [onClose]);

  return (
    <div
      className={`${style.infoBox} ${type === "error" ? style.error : ""}`}
      role="alert"
    >
      <p>{message}</p>
      <button onClick={onClose} className={style.btn}>
        x
      </button>
    </div>
  );
}

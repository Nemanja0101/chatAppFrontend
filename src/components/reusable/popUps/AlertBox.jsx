import { useEffect } from "react";
import style from "./alertbox.module.css";

export default function AlertBox({ title, message, onClose }) {
  useEffect(() => {
    const intervalId = setTimeout(() => {
      onClose();

      return () => clearTimeout(intervalId);
    }, 3000);
  }, [onClose]);

  return (
    <div className={style.alertBox} aria-label="Alert shown on screen">
      <h1>{title}</h1>
      <p>{message}</p>
      <button onClick={onClose} className={style.btn}>
        OK
      </button>
    </div>
  );
}

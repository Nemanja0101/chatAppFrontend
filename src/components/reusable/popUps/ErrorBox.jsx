import { useEffect } from "react";
import style from "./alertbox.module.css";
import { useErrors } from "../../../context/ErrorContext";

export default function ErrorRenderer() {
  const { errorBoxVisible, errorArray, removeError } = useErrors();

  if (!errorBoxVisible) return null;

  return (
    <div className={style.errorContainer}>
      {errorArray.map((msg, index) => (
        <AlertBox
          key={index}
          message={msg}
          onClose={() => removeError(index)}
        />
      ))}
    </div>
  );
}

function AlertBox({ title, message, onClose }) {
  useEffect(() => {
    const timeoutId = setTimeout(onClose, 2000);

    return () => clearTimeout(timeoutId);
  }, [onClose]);

  return (
    <div className={style.errorBox} role="alert">
      {title && <h4>{title}</h4>}
      <p>{message}</p>
      <button onClick={onClose} className={style.btn}>
        OK
      </button>
    </div>
  );
}

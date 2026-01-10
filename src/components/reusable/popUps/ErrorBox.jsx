import { useEffect } from "react";
import style from "./alertbox.module.css";
import { useErrors } from "../../../context/ErrorContext";

// for deletion
export default function ErrorRenderer() {
  const { errorBoxVisible, errorMap, removeError } = useErrors();

  if (!errorBoxVisible) return null;
  // if (errorMap.size() < 1) return null;

  return (
    <div className={style.errorContainer}>
      {Array.from(errorMap.entries()).map(([id, { title, message }]) => (
        <AlertBox
          key={id}
          title={title}
          message={message}
          onClose={() => removeError(id)}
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

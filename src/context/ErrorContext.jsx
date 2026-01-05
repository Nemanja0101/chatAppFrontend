import { createContext, useContext, useState } from "react";

let ErrorContext = createContext(null);

export default function ErrorProvider({ children }) {
  const [errorBoxVisible, setErrorBoxVisible] = useState(false);
  const [errorArray, setErrorArray] = useState(new Map());

  function showError(title, message) {
    setErrorArray((prev) => {
      let newMap = prev;
      newMap.set(title, message);
    });
    console.log("hello from outer space");
    setErrorBoxVisible(true);
  }

  function removeError(index) {
    setErrorArray((prev) => {
      const next = prev.filter((_, i) => i !== index);
      if (next.length === 0) {
        setErrorBoxVisible(false);
      }
      return next;
    });
  }

  function clearErrors() {
    setErrorArray([]);
    setErrorBoxVisible(false);
  }

  return (
    <ErrorContext
      value={{
        showError,
        removeError,
        clearErrors,
        errorBoxVisible,
        errorArray,
      }}
    >
      {children}
    </ErrorContext>
  );
}

export function useErrors() {
  const ctx = useContext(ErrorContext);
  if (!ctx) {
    throw new Error("useErrors must be used inside ErrorProvider");
  }
  return ctx;
}

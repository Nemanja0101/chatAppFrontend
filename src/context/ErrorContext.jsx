import { createContext, useContext, useState } from "react";

let ErrorContext = createContext(null);

export default function ErrorProvider({ children }) {
  const [errorBoxVisible, setErrorBoxVisible] = useState(false);
  const [errorMap, setErrorMap] = useState(new Map());

  function showError(title, message) {
    const id = crypto.randomUUID();
    setErrorMap((prev) => {
      const next = new Map(prev);
      next.set(id, { title, message });
      return next;
    });
    setErrorBoxVisible(true);
  }

  function removeError(title) {
    setErrorMap((prev) => {
      const next = new Map(prev);
      next.delete(title);

      if (next.size === 0) {
        setErrorBoxVisible(false);
      }

      return next;
    });
  }

  function clearErrors() {
    setErrorMap(new Map());
    setErrorBoxVisible(false);
  }

  return (
    <ErrorContext
      value={{
        showError,
        removeError,
        clearErrors,
        errorBoxVisible,
        errorMap,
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

import { createContext, useContext, useState } from "react";

let ConvesationContext = createContext(null);

export default function ConversationProvider({ children }) {
  const [conversations, setConversations] = useState([]);

  function addConversation(convObject) {
    setConversations((prev) =>
      prev.some((convo) => convo.id === convObject.id)
        ? prev
        : [...prev, convObject]
    );
  }

  function setAll(conversations) {
    setConversations(conversations);
  }

  return (
    <ConvesationContext value={{ conversations, addConversation, setAll }}>
      {children}
    </ConvesationContext>
  );
}

export const useConvoContext = () => {
  const ctx = useContext(ConvesationContext);
  if (!ctx) {
    throw new Error(
      "useConvoContext must be used inside ConversationContextProvider"
    );
  }

  return ctx;
};

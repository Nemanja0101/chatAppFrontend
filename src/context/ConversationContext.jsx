import { createContext, useContext, useRef, useState } from "react";

let ConvesationContext = createContext(null);

export default function ConversationProvider({ children }) {
  const [conversations, setConversations] = useState([]);
  const [currentActiveConversation, setCurrentActiveConversation] =
    useState(null);

  const setMessagesRef = useRef(function () {});
  const activeConvoIdRef = useRef(null);

  function determineIncomingMessageDestination(message) {
    console.log("Whole message:" + message);
    const messageBody = message.body;
    console.log("CURRENT ACTIVE:::: " + activeConvoIdRef.current);
    console.log("Convo id from message:" + message.conversationId);
    if (
      activeConvoIdRef.current &&
      message.conversationId === activeConvoIdRef.current
    ) {
      console.log("Setting a message to current conv!:" + message);
      setMessagesRef.current((prev) => [...prev, message]);
    } else {
      setConversations((prev) =>
        prev.map((convo) =>
          convo.id === message.conversationId
            ? { ...convo, unreadCount: convo.unreadCount + 1 }
            : convo
        )
      );
    }
  }
  function registerActiveConversationHandler(setMessagesFn) {
    setMessagesRef.current = setMessagesFn;
  }

  function setActiveConversation(activeConvo) {
    console.log("Current active conversation: ");
    console.log(activeConvo);
    setCurrentActiveConversation(activeConvo);
    activeConvoIdRef.current = activeConvo?.id || null;
  }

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
    <ConvesationContext
      value={{
        currentActiveConversation,
        conversations,
        determineIncomingMessageDestination,
        registerActiveConversationHandler,
        addConversation,
        setAll,
        setActiveConversation,
      }}
    >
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

import { createContext, useContext, useRef, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

let ConvesationContext = createContext(null);

export default function ConversationProvider({ children }) {
  const [conversations, setConversations] = useState([]);
  const [currentActiveConversation, setCurrentActiveConversation] =
    useState(null);
  const { user } = useAuth();

  const userRef = useRef(user);

  // there is some kind of a delay when fetching the user for some reason,
  //so the username ends up being empty at consumption time
  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const setMessagesRef = useRef(function () {});
  const activeConvoIdRef = useRef(null);

  function determineIncomingMessageDestination(message) {
    // console.log("Whole message:" + message);
    // const messageBody = message.body;
    // console.log("CURRENT ACTIVE:::: " + activeConvoIdRef.current);
    // console.log("Convo id from message:" + message.conversationId);

    console.log("i received this message: ");
    console.log(message);
    if (
      activeConvoIdRef.current &&
      message.conversationId === activeConvoIdRef.current
    ) {
      console.log(message.tempId);
      console.log(message.from);
      console.log("Current user username: " + userRef.current.username);
      setMessagesRef.current((prev) => {
        if (message.from === userRef.current.username && message.tempId) {
          return prev.map((oldMsg) =>
            oldMsg.tempId === message.tempId ? message : oldMsg
          );
        }
        return [...prev, message];
      });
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
        setConversations,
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

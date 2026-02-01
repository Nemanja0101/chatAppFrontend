import { createContext, useContext, useRef, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { useInfo } from "./InfoContext";

let ConvesationContext = createContext(null);

const baseUrl = import.meta.env.VITE_APP_URL;

export default function ConversationProvider({ children }) {
  //TODO: check the friends here
  // const [friends, setFriends] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [currentActiveConversation, setCurrentActiveConversation] =
    useState(null);
  const { user } = useAuth();
  const { showInfo } = useInfo();

  const userRef = useRef(user);

  // there is some kind of a delay when fetching the user for some reason,
  //so the username ends up being empty at consumption time
  useEffect(() => {
    userRef.current = user;
    if (!user?.username) return;
  }, [user]);

  const setMessagesRef = useRef(function () {});
  const activeConvoIdRef = useRef(null);

  // GET_FRIENDS feature moved to a separate context:
  // async function getFriends() {
  //   try {
  //     const url = `${baseUrl}/api/v1/friends/myFriends`;
  //     let response = await fetch(url, {
  //       method: "GET",
  //       credentials: "include",
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.message || `Error: ${response.status}`);
  //     }

  //     setFriends(data);

  //     console.log(data);
  //   } catch (error) {
  //     // rethrow for UI
  //     showInfo({ type: "error", message: error.message });
  //   }
  // }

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
            oldMsg.tempId === message.tempId ? message : oldMsg,
          );
        }
        return [...prev, message];
      });
    } else {
      setConversations((prev) =>
        prev.map((convo) =>
          convo.id === message.conversationId
            ? { ...convo, unreadCount: convo.unreadCount + 1 }
            : convo,
        ),
      );
    }
  }
  function registerActiveConversationHandler(setMessagesFn) {
    setMessagesRef.current = setMessagesFn;
  }

  function setActiveConversation(activeConvo) {
    activeConvo.unreadCount = 0;
    setCurrentActiveConversation(activeConvo);
    activeConvoIdRef.current = activeConvo?.id || null;
  }

  function addConversation(convObject) {
    console.log("trying to add this conversation:");
    console.log(convObject);

    setConversations((prev) =>
      prev.some((convo) => convo.id === convObject.id)
        ? prev
        : [...prev, convObject],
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
      "useConvoContext must be used inside ConversationContextProvider",
    );
  }

  return ctx;
};

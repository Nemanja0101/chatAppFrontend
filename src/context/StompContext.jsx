import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useConvoContext } from "./ConversationContext";
import { useAuth } from "./AuthContext";
import { useMemo } from "react";

const baseUrl = import.meta.env.VITE_APP_URL;

//create context
const StompContext = createContext();

export const StompProvider = ({ children }) => {
  const clientRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const {
    determineIncomingMessageDestination,
    addConversation,
    conversations,
  } = useConvoContext();
  const { user } = useAuth();

  useEffect(() => {
    //establish a connection

    const client = new Client({
      webSocketFactory: () => new SockJS(`${baseUrl}/chatServer`),
      connectionTimeout: 5000,
      debug: (message) =>
        console.log("Custom debug message received: ", message),
    });

    //frame here refers to the CONNECT frame received from the stomp
    //message broker on the server side
    client.onConnect = (frame) => {
      console.log(
        "Connected to borker, session ID: ",
        frame.headers["session"],
      );

      setConnected(true);

      //Maybe subscribe immediately
      client.subscribe("/topic/messages", (msg) => {
        console.log("Message received:", JSON.parse(msg.body));
      });

      client.subscribe("/user/queue/private", (msg) => {
        const data = JSON.parse(msg.body);

        console.log("123:" + data);

        if (data.action === "ADDED_TO_GROUP") {
          console.log("USER ADDED TO GROUP:");
          console.log(data);

          addConversation(data.conversation);
        }

        if (data.action === "FIRST_MESSAGE_PER_CONVERSATION") {
          console.log("AAAAA");
          console.log(data);
          addConversation(data.conversationDto);
        }

        //I THINK THIS IS OLD CODE:
        // if (data.action === "INCOMING_CONVERSATION") {
        //   console.log("INCOMING CHAT:");
        //   console.log(data);
        //   addConversation(data.conversationDto);
        // }

        determineIncomingMessageDestination(data);
      });
    };

    client.heartbeatOutgoing = 20000;
    client.heartbeatIncoming = 10000;

    client.onDisconnect = () => {
      console.log("Client disconnected successfully");
    };

    client.onStompError = (frame) => {
      console.error("Broker error:", frame.headers["message"], frame.body);
    };

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
    };
  }, [user]);

  useEffect(() => {
    if (!connected || !clientRef.current) return;

    const subscriptions = [];

    conversations.forEach((convo) => {
      const topic = `/topic/group.${convo.id}`;

      console.log("Subscribing to existing conversation topic:", topic);

      const sub = clientRef.current.subscribe(topic, (msg) => {
        const messageData = JSON.parse(msg.body);
        determineIncomingMessageDestination(messageData);
      });

      subscriptions.push(sub);
    });

    return () => {
      subscriptions.forEach((s) => s.unsubscribe());
    };
  }, [conversations, connected]);

  const disconnect = () => {
    if (clientRef.current && connected) {
      clientRef.current.deactivate();
      setConnected(false);
      clientRef.current = null;
      console.log("STOMP client disconnected manually");
    }
  };

  const sendMessage = (dest, tempMsgObject) => {
    if (clientRef.current && connected) {
      clientRef.current.publish({
        destination: dest,
        body: JSON.stringify({
          tempId: tempMsgObject.tempId,
          content: tempMsgObject.content,
          conversationId: tempMsgObject.conversationId,
        }),
      });
    }
  };

  const markAsRead = (dest, conversationId) => {
    if (clientRef.current && connected) {
      clientRef.current.publish({
        destination: dest,
        body: JSON.stringify({
          conversationId: conversationId,
        }),
      });
    }
  };

  const contextValue = useMemo(
    () => ({
      connected,
      sendMessage,
      client: clientRef.current,
      disconnect,
      markAsRead,
    }),
    [connected],
  );

  return <StompContext value={contextValue}>{children}</StompContext>;
};

export const useStomp = () => useContext(StompContext);

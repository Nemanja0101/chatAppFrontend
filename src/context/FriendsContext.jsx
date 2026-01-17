import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthContext";

const FriendsContext = createContext(null);

const baseUrl = import.meta.env.VITE_APP_URL;

export function FriendsProvider({ children }) {
  //   const { user } = useAuth();
  const [friends, setFriends] = useState([]);

  async function getFriends() {
    try {
      const url = `${baseUrl}/api/v1/friends/myFriends`;
      let response = await fetch(url, {
        method: "GET",
        credentials: "include",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch friends");
      }

      setFriends(data);
      return data;
    } catch (error) {
      throw error;
    }
  }

  return (
    <FriendsContext
      value={{
        friends,
        getFriends,
        setFriends,
      }}
    >
      {children}
    </FriendsContext>
  );
}

export function useFriends() {
  const ctx = useContext(FriendsContext);
  if (!ctx) {
    throw new Error("useFriends must be used inside FriendsProvider");
  }
  return ctx;
}

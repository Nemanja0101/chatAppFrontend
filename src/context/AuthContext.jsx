import { createContext, useEffect, useState, useContext } from "react";

const AuthContext = createContext(null);
const baseUrl = import.meta.env.VITE_APP_URL;
import { useInfo } from "./InfoContext";
import { useMemo } from "react";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { showInfo } = useInfo();

  async function login(email, password) {
    try {
      const response = await fetch(`${baseUrl}/api/v1/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
        credentials: "include",
      });

      if (!response.ok) {
        // either results in the parsing of the error body, or the default error message
        // if i parse an invalid body it would result in json throwing, this contains it
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Error: ${response.status}`);
      }

      const data = await response.json();

      setUser({ username: data.username });
      setIsAuthenticated(true);

      return data.success;
    } catch (error) {
      //re-throw for ui
      throw error;
    }
  }

  async function register(email, username, password, confirmPassword) {
    try {
      const response = await fetch(`${baseUrl}/api/v1/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          username: username,
          password: password,
          confirmPassword: confirmPassword,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => {});
        throw new Error(errorData.message || `Error: ${response.status}`);
      }

      const data = await response.json();

      setUser({ username: data.username });
      setIsAuthenticated(true);

      //send true/false
      return data.success;
    } catch (error) {
      throw error;
    }
  }

  useEffect(() => {
    async function getUsername() {
      try {
        const response = await fetch(`${baseUrl}/api/v1/user/me`, {
          method: "GET",
          credentials: "include",
        });
        //TODO: SHOW ERRORS
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || "Error: ${response.status}");
        }

        //this ignores email for now
        const data = await response.json();
        setUser({ username: data.username });
        setIsAuthenticated(true);
      } catch (err) {
        setUser(null); // user not logged in
        setIsAuthenticated(false);
        showInfo({ type: "error", message: err.message });
      } finally {
        setIsLoading(false);
      }
    }

    getUsername();
  }, []);

  const contextValue = useMemo(
    () => ({
      user,
      login,
      register,
      setUser,
      isAuthenticated,
      isLoading,
    }),
    [user, isAuthenticated, isLoading]
  );

  return <AuthContext value={contextValue}>{children}</AuthContext>;
};

//not necessary
export const useAuth = () => useContext(AuthContext);

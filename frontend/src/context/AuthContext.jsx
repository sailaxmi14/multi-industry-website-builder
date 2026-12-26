import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { toast } from "react-toastify";

import { clearResources } from "../hooks/useResource";
import api from "../services/api";

const AuthContext = createContext(null);

const getSavedUser = () => {
  try {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getSavedUser);
  const [loading, setLoading] = useState(true);

  // Verify authentication when the application starts
  useEffect(() => {
    let active = true;

    const verifyUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        localStorage.removeItem("user");
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");

        if (!active || localStorage.getItem("token") !== token) {
          return;
        }

        const { userId } = response.data;
        const savedUser = getSavedUser();

        if (!userId) {
          throw new Error("Invalid authentication response");
        }

        const currentUser =
          savedUser && savedUser.id === userId
            ? savedUser
            : { id: userId };

        setUser(currentUser);

        localStorage.setItem(
          "user",
          JSON.stringify(currentUser)
        );
      } catch (error) {
        if (!active || localStorage.getItem("token") !== token) {
          return;
        }

        if (
          error.response?.status === 401 ||
          error.response?.status === 403
        ) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        }

        // Any other failure (server asleep, no network) keeps the saved
        // login; each page shows its own retry message.
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    verifyUser();

    return () => {
      active = false;
    };
  }, []);

  // The API rejected the saved login while the client was working
  useEffect(() => {
    const handleExpired = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      clearResources();
      setUser(null);
      toast.info("Your session has ended. Please log in again.", {
        toastId: "session-ended"
      });
    };

    window.addEventListener("auth:expired", handleExpired);

    return () => window.removeEventListener("auth:expired", handleExpired);
  }, []);

  // Login
  const login = async (credentials) => {
    setLoading(true);

    try {
      const response = await api.post(
        "/auth/login",
        credentials
      );

      const { token, user } = response.data;

      if (!token || !user?.id) {
        throw new Error("Invalid login response");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      clearResources();
      setUser(user);

      return response.data;
    } finally {
      setLoading(false);
    }
  };

  // Register
  const register = async (userData) => {
    setLoading(true);

    try {
      const response = await api.post(
        "/auth/register",
        userData
      );

      return response;
    } finally {
      setLoading(false);
    }
  };

  // Shows a changed name everywhere at once
  const updateUser = (changes) => {
    const updated = { ...user, ...changes };

    localStorage.setItem("user", JSON.stringify(updated));
    setUser(updated);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    clearResources();
    setUser(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
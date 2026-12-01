import AuthContext from "./AuthContext";
import { useEffect, useState } from "react";

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(() =>
    Boolean(localStorage.getItem("token")),
  );

  function login(userData) {
    localStorage.setItem("token", userData.token);
    setUser(userData);
  }

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      return;
    }
    const controller = new AbortController();

    async function restoreUser() {
      try {
        const response = await fetch("https://realworld.habsida.net/api/user", {
          headers: {
            Authorization: `Token ${token}`,
          },
          signal: controller.signal,
        });
        if (response.status === 401) {
          localStorage.removeItem("token");
          return;
        }
        if (!response.ok) {
          throw new Error("Failed to restore session");
        }
        const result = await response.json();
        setUser(result.user);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsAuthLoading(false);
        }
      }
    }

    restoreUser();

    return () => controller.abort();
  }, []);

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;

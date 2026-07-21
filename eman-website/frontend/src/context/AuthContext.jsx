import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("eman_token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .me(token)
      .then(({ user }) => setUser(user))
      .catch(() => {
        setToken(null);
        localStorage.removeItem("eman_token");
      })
      .finally(() => setLoading(false));
  }, [token]);

  function onAuthSuccess({ token, user }) {
    localStorage.setItem("eman_token", token);
    setToken(token);
    setUser(user);
  }

  function logout() {
    localStorage.removeItem("eman_token");
    setToken(null);
    setUser(null);
  }

  async function refreshUser() {
    if (!token) return;
    const { user } = await api.me(token);
    setUser(user);
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, onAuthSuccess, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

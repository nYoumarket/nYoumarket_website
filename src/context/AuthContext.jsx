import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

// Hardcoded credentials (no backend required)
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "admin123",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Persist login across page refreshes
    const stored = sessionStorage.getItem("nyoumarket_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback((username, password) => {
    if (
      username === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      const userData = { username, role: "admin" };
      setUser(userData);
      sessionStorage.setItem("nyoumarket_user", JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: "Invalid username or password." };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem("nyoumarket_user");
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

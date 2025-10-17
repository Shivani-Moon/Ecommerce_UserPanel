import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const storedUser = JSON.parse(localStorage.getItem("user")) || null;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(storedUser);

  const login = ({ username, password }) => {
    if (username === "admin" && password === "admin123") {
      const u = { username, role: "admin" };
      setUser(u);
      localStorage.setItem("user", JSON.stringify(u));
      return { success: true };
    } else if (username === "user" && password === "user123") {
      const u = { username, role: "user" };
      setUser(u);
      localStorage.setItem("user", JSON.stringify(u));
      return { success: true };
    } else {
      return { success: false, msg: "Invalid credentials" };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

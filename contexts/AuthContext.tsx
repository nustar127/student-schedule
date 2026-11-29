import React, { createContext, useContext, useState } from "react";

type AuthContextValue = {
  user: string | null;
  login: (login: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<string | null>(null);

  function login(loginValue: string) {
    setUser(loginValue);
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth должен вызываться внутри AuthProvider");
  }

  return context;
}

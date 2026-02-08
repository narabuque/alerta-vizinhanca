import { useState } from "react";
import { AuthContext } from "./auth";

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  function login(dadosUsuario) {
    setUsuario(dadosUsuario);
  }

  function logout() {
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

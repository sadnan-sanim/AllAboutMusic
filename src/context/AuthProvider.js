import React, { createContext } from "react";
import useCred from "../hooks/useCred";
export const AuthContext = createContext();
const AuthProvider = ({ children }) => {
  const allContexts = useCred();
  return (
    <AuthContext.Provider value={allContexts}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;

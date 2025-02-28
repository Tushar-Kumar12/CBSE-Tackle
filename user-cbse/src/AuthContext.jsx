import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

const AuthContext = createContext();

// eslint-disable-next-line react/prop-types
export function AuthProvider({ children }) {
  const [status, setStatus] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    verifyUser();
  }, []);

  const verifyUser = () => {
    const token = Cookies.get("jwtToken");

    if (!token) {
      setStatus(false);
      setLoading(false);
      return;
    }

    axios
      .get("http://localhost:3002/auth/verify", {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      })
      .then((res) => {
        setStatus(res.data.status || false);
      })
      .catch((err) => {
        setStatus(false);
        console.error("Verification failed:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <AuthContext.Provider value={{ status, setStatus, loading, verifyUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

import { useState, useEffect } from "react";
import { Navigate } from "react-router";
import { verifyToken } from "../api/users";

function ProtectedRoute({ children }) {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const check = async () => {
      try {
        await verifyToken();
        setStatus("ok");
      } catch {
        setStatus("denied");
      }
    };
    check();
  }, []);

  if (status === "loading") return null;
  if (status === "ok") return children;
  return <Navigate to="/user/login" />;
}

export default ProtectedRoute;

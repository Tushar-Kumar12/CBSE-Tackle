import { useAuth } from "./AuthContext";
import { Navigate } from "react-router-dom";

// eslint-disable-next-line react/prop-types
const ProtectedRoute = ({ children }) => {
  const { status, loading } = useAuth();

  if (loading) return <h2>Loading...</h2>; // You can replace this with a spinner

  // Redirect if not authenticated
  if (!status) return <Navigate to="/" replace />;

  return children;
};

export default ProtectedRoute;

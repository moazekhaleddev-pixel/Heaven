import { Navigate } from "react-router-dom";
import { useUser } from "../hooks/useUser";
import Spinner from "./Spinner";

export default function ProtectedRoute({ children }) {
  const { isLoading, isAuthenticated } = useUser();

  if (isLoading) return <Spinner />;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return children;
}

import { Navigate } from "react-router-dom";
import { useUser } from "../hooks/useUser";
import Spinner from "./Spinner";

export default function GuestRoute({ children }) {
  const { isLoading, isAuthenticated } = useUser();

  if (isLoading) return <Spinner />;

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return children;
}
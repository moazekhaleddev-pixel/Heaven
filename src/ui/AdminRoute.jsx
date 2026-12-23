import { Navigate } from "react-router-dom";
import { useUser } from "../hooks/useUser";
import Spinner from "./Spinner";

export default function AdminRoute({ children }) {
  const { isLoading, isAdmin } = useUser();

  if (isLoading) return <Spinner />;

  if (!isAdmin) return <Navigate to={"/dashboard"} replace />;

  return children;

}

import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../services/apiAuth";

export function useUser() {
  const {
    isLoading,
    data: user,
    error,
  } = useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
  });

  const isAuthenticated =
    Boolean(user) && !error && user?.role === "authenticated";
  const role = user?.app_metadata?.role ?? "user";
  const isAdmin = role === "admin";

  return { user, isLoading, isAuthenticated, isAdmin, error };
}

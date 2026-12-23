import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../services/apiUsers";

export function useUsers(options = {}) {
  const { data, error, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    ...options,
  });

  return { users: data ?? [], error, isLoading };
}

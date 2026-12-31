import { useQuery } from "@tanstack/react-query";
import { getTodaysActivity } from "../services/apiDashboard";

export function useTodaysActivity() {
  const { data: todaysStays, isLoading, error } = useQuery({
    queryKey: ["todaysActivity"],
    queryFn: getTodaysActivity,
  });

  return { todaysStays, isLoading, error };
}

import { useQuery } from "@tanstack/react-query";
import { getRecentBookings } from "../services/apiDashboard";
import { useSearchParams } from "react-router-dom";
import { subDays } from "date-fns";

export function useRecentBookings() {
  const [searchParams] = useSearchParams();
  const numDays = Number(searchParams.get("last")) || 7;
  const queryDate = subDays(new Date(), numDays).toISOString();

  const { data: recentBookings, isLoading ,error} = useQuery({
    queryFn: () => getRecentBookings(queryDate),
    queryKey: ["recentBookings", numDays],
  });

  return { isLoading, recentBookings ,error};
}

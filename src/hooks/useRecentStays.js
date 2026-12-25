import { useQuery } from "@tanstack/react-query";
import { getRecentStays } from "../services/apiDashboard";
import { useSearchParams } from "react-router-dom";
import { subDays } from "date-fns";

export function useRecentStays() {
  const [searchParams] = useSearchParams();
  const numDays = Number(searchParams.get("last")) || 7;
  const queryDate = subDays(new Date(), numDays).toISOString();

  const { data: recentStays, isLoading,error } = useQuery({
    queryFn: () => getRecentStays(queryDate),
    queryKey: ["recentStays", numDays],
  });

  const confirmedStays = recentStays?.filter(
    ({ status }) => status === "checked-out" || status === "checked-in",
  );

  return { isLoading, recentStays, confirmedStays ,error};
}

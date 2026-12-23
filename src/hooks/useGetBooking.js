import { useQuery } from "@tanstack/react-query";
import { getBooking } from "../services/apiBookings";

export function useGetBooking(id) {
  const {
    data: booking,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["bookings", id],
    queryFn: () => getBooking(id),
  });
  return {
    booking,
    isLoading,
    error,
  };
}

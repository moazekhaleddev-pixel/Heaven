import { useGetBookings } from "../../hooks/useGetBookings";
import TextSummary from "../../ui/TextSummary";

export default function BookingsSummary() {
  const {
    data: { count },
    isLoading,
    error,
  } = useGetBookings();
  if (error) return null;
  return (
    <TextSummary isLoading={isLoading}>Total: {count} Bookings</TextSummary>
  );
}

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBooking } from "../services/apiBookings";
import toast from "react-hot-toast";

export function useDeleteBooking() {
  const queryClient = useQueryClient();
  const { mutate, error, isLoading } = useMutation({
    mutationFn: deleteBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
      queryClient.invalidateQueries({
        queryKey: ["recentStays"],
      });
      queryClient.invalidateQueries({
        queryKey: ["recentBookings"],
      });
      queryClient.invalidateQueries({
        queryKey: ["todaysActivity"],
      });
      toast.success("Booking deleted successfully");
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
  return {
    deleteBooking: mutate,
    error,
    isLoading,
  };
}

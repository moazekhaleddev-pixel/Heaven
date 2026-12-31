import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../services/apiBookings";
import toast from "react-hot-toast";

export function useCheckOut() {
  const queryClient = useQueryClient();
  const { mutate, isLoading, error } = useMutation({
    mutationFn: ({ id, newBooking }) => updateBooking(id, newBooking),
    onSuccess: () => {
      toast.success("Booking checked out successfully");
      queryClient.invalidateQueries({ active: true });
      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
      queryClient.invalidateQueries({
        queryKey: ["todaysActivity"],
      });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return {
    mutate,
    isLoading,
    error,
  };
}

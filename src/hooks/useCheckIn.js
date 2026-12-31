import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../services/apiBookings";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

export function useCheckIn() {
  const queryClient = useQueryClient();
  const params = useParams();
  const { bookingId } = params;
  const { mutate, isLoading, error } = useMutation({
    mutationFn: ({ id, newBooking }) => updateBooking(id, newBooking),
    onSuccess: () => {
      toast.success("booking checked in successfuly");
      queryClient.invalidateQueries({
        queryKey: ["bookings", bookingId],
      });
      queryClient.invalidateQueries({ active: true });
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

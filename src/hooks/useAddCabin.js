import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCabin } from "../services/apiCabins";
import toast from "react-hot-toast";
export function useAddCabin() {
  const queryClient = useQueryClient();
  const { mutate, isLoading } = useMutation({
    mutationKey: ["cabinCreate"],
    mutationFn: createCabin,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cabins"],
      });
      toast.success("Cabin created successfuly");
    },
    onError: (err) => toast.error(err.message),
  });
  return { mutate, isLoading };
}

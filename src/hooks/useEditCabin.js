import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editCabin } from "../services/apiCabins";
import toast from "react-hot-toast";
export function useEditCabin() {
  const queryClient = useQueryClient();
  const { data, mutate, isLoading } = useMutation({
    mutationKey: ["cabinEdit"],
    mutationFn: ({ newCabinData, cabinId, oldImageName }) =>
      editCabin(newCabinData, cabinId, oldImageName),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cabins"],
      });
      toast.success("Cabin edited successfuly");
    },
    onError: (error) => toast.error(error.message),
  });
  return { data, mutate, isLoading };
}

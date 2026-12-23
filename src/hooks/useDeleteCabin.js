import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCabin } from "../services/apiCabins";
import toast from "react-hot-toast";

export function useDeleteCabin() {
  const QueryClient = useQueryClient();
  const { isLoading, mutate } = useMutation({
    mutationFn: deleteCabin,
    mutationKey: ["delete-cabin"],
    onSuccess: () => {
      QueryClient.invalidateQueries({
        queryKey: ["cabins"],
      });
      toast.success("Cabin Deleted succesfuly");
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
  function handleDeleteCabin(id) {
    if (isLoading) return;
    mutate(id);
  }
  return {
    isLoading,
    handleDeleteCabin,
  };
}

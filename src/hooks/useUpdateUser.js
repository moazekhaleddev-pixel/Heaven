import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateUserData as updateUserDataApi } from "../services/apiUsers";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  const { mutate: updateUser, isLoading } = useMutation({
    mutationKey: ["update-user"],
    mutationFn: updateUserDataApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
      toast.success("User data updated successfully");
    },
    onError: (err) => toast.error(err?.message ),
  });

  return { updateUser, isLoading };
}

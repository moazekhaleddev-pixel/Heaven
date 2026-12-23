import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateUserPassword as updateUserPasswordApi } from "../services/apiUsers";

export function useUpdatePassword() {
  const queryClient = useQueryClient();

  const { mutate: updatePassword, isLoading } = useMutation({
    mutationKey: ["update-password"],
    mutationFn: updateUserPasswordApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
      toast.success("Password updated successfully");
    },
    onError: (err) => toast.error(err?.message || "Failed to update password"),
  });

  return { updatePassword, isLoading };
}

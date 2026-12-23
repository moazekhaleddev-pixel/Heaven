import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { inviteUser as inviteUserApi } from "../services/apiUsers";

export function useInviteUser() {
  const queryClient = useQueryClient();
  const { mutate, isLoading } = useMutation({
    mutationKey: ["invite-user"],
    mutationFn: ({ fullName, email, isAdmin }) =>
      inviteUserApi({ fullName, email, isAdmin }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Invitation sent successfully");
    },
    onError: (error) => toast.error(error.message),
  });

  return { inviteUser: mutate, isLoading };
}

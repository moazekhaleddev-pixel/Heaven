import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSetting } from "../services/apiSettings";
import toast from "react-hot-toast";

export function useEditSettings() {
  const queryClient = useQueryClient();
  const { isLoading, mutate } = useMutation({
    mutationKey:["settings"],
    mutationFn: updateSetting,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings"] });
      toast.success("Settings edited successfully");
    },
    onError: (err) => toast.error(err.message),
  });
  return {
    isLoading,
    mutate,
  };
}

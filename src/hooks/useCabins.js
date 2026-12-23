import { useQuery } from "@tanstack/react-query";
import { getCabins } from "../services/apiCabins";

export function useCabins({ select, ...options } = {}) {
  const { data, error, isLoading } = useQuery({
    queryKey: ["cabins"],
    queryFn: getCabins,
    ...options,
    select,
  });

  return { data, error, isLoading };
}

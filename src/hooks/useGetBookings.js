import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBookings } from "../services/apiBookings";
import { useSearchParams } from "react-router-dom";

export function useGetBookings({ select, ...options } = {}) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query");
  const filterValue = searchParams.get("status");
  const sortByDates = searchParams.get("sortByDates");
  const sortByPrices = searchParams.get("sortByPrices");
  const sortArray = [sortByDates, sortByPrices].filter(Boolean);
  const page = +searchParams.get("page") || 1;
  const filterObj =
    filterValue && filterValue !== "all"
      ? {
          field: "status",
          value: filterValue === "all" ? null : filterValue,
          method: "eq",
        }
      : null;

  const {
    data = {},
    error,
    isLoading,
  } = useQuery({
    queryKey: ["bookings", query, filterValue, sortByDates, sortByPrices, page],
    queryFn: () =>
      getBookings({
        query,
        filter: filterObj,
        sort: sortArray,
        page,
      }),
    select,
    ...options,
  });
  const pages = Math.ceil(data?.count / 7);
  if (page !== pages)
    queryClient.prefetchQuery({
      queryKey: [
        "bookings",
        query,
        filterValue,
        sortByDates,
        sortByPrices,
        page + 1,
      ],
      queryFn: () =>
        getBookings({
          query,
          filter: filterObj,
          sort: sortArray,
          page: page + 1,
        }),
      select,
      ...options,
    });
  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: [
        "bookings",
        query,
        filterValue,
        sortByDates,
        sortByPrices,
        page - 1,
      ],
      queryFn: () =>
        getBookings({
          query,
          filter: filterObj,
          sort: sortArray,
          page: page - 1,
        }),
      select,
      ...options,
    });
  return {
    data,
    error,
    isLoading,
  };
}

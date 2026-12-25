import styled from "styled-components";
import { useRecentBookings } from "../hooks/useRecentBookings";
import { useRecentStays } from "../hooks/useRecentStays";
import { formatCurrency } from "../utils/helpers";
import { useSearchParams } from "react-router-dom";
import Text from "../../ui/Text";
import { useCabins } from "../../hooks/useCabins";
import ErrorState from "../../ui/ErrorState";

const StyledDashboardLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
`;

export default function DashboardLayout() {
  const {
    recentBookings,
    isLoading: isLoadingRecentBookings,
    errorRecentBookings,
  } = useRecentBookings();

  const [searchParams] = useSearchParams;
  const numDays = Number(searchParams?.get("list")) || 7;

  const {
    recentStays,
    isLoading: isLoadingRecentStays,
    confirmedStays,
    errorRecentStays,
  } = useRecentStays();

  const { cabinsCount, isLoading, error } = useCabins({
    select: (cabins) => cabins.length,
  });

  const bookingsNum = recentBookings?.length;
  const sales = formatCurrency(
    recentBookings.reduce(
      (cur, { total_price: totalPrice }) => totalPrice + cur,
      0,
    ),
  );
  const checkIns = confirmedStays.filter(
    ({ status }) => status === "checked-in",
  ).length;

  const occupiedNights = confirmedStays.reduce(
    (acc, cur) => acc + cur.numNights,
    0,
  );
  const availableNights = numDays * cabinsCount;
  const occupancy = Math.round((occupiedNights / availableNights) * 100);
  if ((isLoading, isLoadingRecentBookings, isLoadingRecentStays))
    return <Text>Loading</Text>;

  if (error || errorRecentBookings || errorRecentStays)
    return (
      <ErrorState
        title="Couldn't load Dashboard"
        message="Something went wrong try again"
      />
    );
  return <StyledDashboardLayout>
    
  </StyledDashboardLayout>;
}

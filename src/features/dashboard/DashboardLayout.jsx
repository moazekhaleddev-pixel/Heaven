import styled from "styled-components";
import { useRecentBookings } from "../../hooks/useRecentBookings";
import { useRecentStays } from "../../hooks/useRecentStays";
import { formatCurrency } from "../../utils/helpers";
import { useSearchParams } from "react-router-dom";
import Text from "../../ui/Text";
import { useCabins } from "../../hooks/useCabins";
import ErrorState from "../../ui/ErrorState";
import Stats from "./Stats";
import Stat from "../dashboard/Stat";
import {
  Banknote,
  CalendarCheck,
  CalendarDaysIcon,
  ChartNoAxesColumn,
} from "lucide-react";
import Bookings from "../../pages/Bookings";
const StyledDashboardLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  margin-top: var(--space-6);
`;

export default function DashboardLayout() {
  const {
    recentBookings,
    isLoading: isLoadingRecentBookings,
    errorRecentBookings,
  } = useRecentBookings();

  const [searchParams] = useSearchParams();
  const numDays = +searchParams?.get("last") || 7;

  const {
    recentStays,
    isLoading: isLoadingRecentStays,
    confirmedStays,
    errorRecentStays,
  } = useRecentStays();

  const {
    data: cabinsCount,
    isLoading,
    error,
  } = useCabins({
    select: (cabins) => cabins.length,
  });

  const bookingsNum = recentBookings?.length;
  const sales = formatCurrency(
    recentBookings?.reduce(
      (cur, { total_price: totalPrice }) => totalPrice + cur,
      0,
    ),
  );
  const checkIns = confirmedStays?.filter(
    ({ status }) => status === "checked-in",
  ).length;

  const occupiedNights =
    confirmedStays?.reduce((acc, cur) => acc + (cur.nights_num ?? 0), 0) ?? 0;

  const availableNights = numDays * (cabinsCount ?? 0);

  const occupancy =
    availableNights > 0
      ? Math.round((occupiedNights / availableNights) * 100)
      : 0;
  const isLoadingPage =
    isLoading || isLoadingRecentBookings || isLoadingRecentStays;

  if (error || errorRecentBookings || errorRecentStays)
    return (
      <ErrorState
        title="Couldn't load Dashboard"
        message="Something went wrong try again"
      />
    );
  return (
    <StyledDashboardLayout>
      <Stats isLoading={isLoadingPage}>
        <Stat
          icon={CalendarDaysIcon}
          title={"BOOKINGS"}
          iconColor="var(--blue-500)"
          value={bookingsNum}
        />
        <Stat
          icon={Banknote}
          title={"SALES"}
          iconColor="var(--green-500)"
          value={sales}
        />
        <Stat
          icon={CalendarCheck}
          title={"CHECK INS"}
          iconColor="var(--violet-500)"
          value={checkIns}
        />
        <Stat
          icon={ChartNoAxesColumn}
          title={"Occupancy rate"}
          iconColor="var(--amber-500)"
          value={`${occupancy}%`}
        />
      </Stats>
    </StyledDashboardLayout>
  );
}

import styled from "styled-components";
import { useRecentBookings } from "../../hooks/useRecentBookings";
import { useRecentStays } from "../../hooks/useRecentStays";
import { useTodaysActivity } from "../../hooks/useTodaysActivity";
import { formatCurrency } from "../../utils/helpers";
import { useSearchParams } from "react-router-dom";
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
import StatsSkeleton from "./StatsSkeleton";
import StaysSection from "./StaysSection";
import SalesChart from "./SalesChart";
import SalesSkeleton from "./SalesSkeleton";
const StyledDashboardLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  margin-top: var(--space-6);
`;

function toSafeNumber(value) {
  return Number.isFinite(value) ? value : 0;
}

export default function DashboardLayout() {
  const {
    recentBookings,
    isLoading: isLoadingRecentBookings,
    error: errorRecentBookings,
  } = useRecentBookings();

  const [searchParams] = useSearchParams();
  const numDays = +searchParams?.get("last") || 7;

  const {
    recentStays,
    isLoading: isLoadingRecentStays,
    confirmedStays,
    error: errorRecentStays,
  } = useRecentStays();

  const {
    todaysStays,
    isLoading: isLoadingTodaysActivity,
    error: errorTodaysActivity,
  } = useTodaysActivity();

  const {
    data: cabinsCount,
    isLoading,
    error,
  } = useCabins({
    select: (cabins) => cabins.length,
  });

  const bookingsNum = toSafeNumber(recentBookings?.length);
  const salesTotal = toSafeNumber(
    recentBookings?.reduce(
      (total, { total_price: totalPrice }) =>
        total + toSafeNumber(totalPrice),
      0,
    ),
  );
  const sales = formatCurrency(salesTotal);
  const checkIns = toSafeNumber(
    confirmedStays?.filter(({ status }) => status === "checked-in").length,
  );

  const occupiedNights = toSafeNumber(
    confirmedStays?.reduce(
      (total, cur) => total + toSafeNumber(cur.nights_num),
      0,
    ),
  );

  const availableNights = toSafeNumber(numDays) * toSafeNumber(cabinsCount);

  const occupancy = toSafeNumber(
    availableNights > 0
      ? Math.round((occupiedNights / availableNights) * 100)
      : 0,
  );
  const isLoadingPage =
    isLoading || isLoadingRecentBookings || isLoadingRecentStays || isLoadingTodaysActivity;

  if (error || errorRecentBookings || errorRecentStays || errorTodaysActivity)
    return (
      <ErrorState
        title="Couldn't load Dashboard"
        message="Something went wrong try again"
      />
    );
  return (
    <StyledDashboardLayout>
      {isLoadingPage ? (
        <StatsSkeleton />
      ) : (
        <Stats>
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
      )}
      <StaysSection
        todaysStays={todaysStays}
        recentStays={recentStays}
        isLoading={isLoadingPage}
      />
      {isLoadingPage ? (
        <SalesSkeleton />
      ) : (
        <SalesChart recentBookings={recentBookings} numDays={numDays} />
      )}
    </StyledDashboardLayout>
  );
}

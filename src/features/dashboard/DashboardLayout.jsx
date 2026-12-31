import styled from "styled-components";
import { useRecentBookings } from "../../hooks/useRecentBookings";
import { useMediaQuery } from "../../hooks/useMediaQuery";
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
import StaysSkeleton from "./StaysSkeleton";
import StayDurationChart from "./StayDurationChart";
import StayDurationSkeleton from "./StayDurationSkeleton";
import SalesChart from "./SalesChart";
import SalesSkeleton from "./SalesSkeleton";
const StyledDashboardLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  margin-top: var(--space-6);
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: ${({ $isCompact }) => $isCompact ? "minmax(0, 1fr)" : "minmax(0, 2fr) minmax(0, 3fr)"};
  align-items: stretch;
  gap: var(--space-6);

  & > * {
    min-width: 0;
  }
`;

function toSafeNumber(value) {
  return Number.isFinite(value) ? value : 0;
}

export default function DashboardLayout() {
  const isCompact = useMediaQuery("(max-width: 900px)");
  const variant = isCompact ? "cards" : "table";
  const legendPosition = isCompact ? "bottom" : "side";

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
      <ChartsGrid $isCompact={isCompact}>
        {isLoadingPage ? (
          <>
            <StayDurationSkeleton legendPosition={legendPosition} />
            <SalesSkeleton />
          </>
        ) : (
          <>
            <StayDurationChart recentStays={recentStays} legendPosition={legendPosition} />
            <SalesChart recentBookings={recentBookings} numDays={numDays} />
          </>
        )}
      </ChartsGrid>
      {isLoadingPage ? (
        <StaysSkeleton variant={variant} />
      ) : (
        <StaysSection todaysStays={todaysStays} variant={variant} />
      )}
    </StyledDashboardLayout>
  );
}

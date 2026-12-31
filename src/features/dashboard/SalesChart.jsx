import { useId } from "react";
import {
  eachDayOfInterval,
  format,
  isValid,
  parseISO,
  startOfDay,
  subDays,
} from "date-fns";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import styled from "styled-components";
import EmptyState from "../../ui/EmptyState";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import SalesTooltip from "./SalesTooltip";

const currencyAxis = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function toSafeNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function getDailySalesData(recentBookings, numDays) {
  const end = startOfDay(new Date());
  const start = subDays(end, numDays - 1);
  const data = eachDayOfInterval({ start, end }).map((date) => ({
    date,
    label: format(date, "MMM d"),
    totalSales: 0,
    extrasSales: 0,
  }));
  const buckets = new Map(
    data.map((bucket) => [format(bucket.date, "yyyy-MM-dd"), bucket]),
  );

  for (const booking of recentBookings ?? []) {
    if (typeof booking?.created_at !== "string") continue;
    const date = parseISO(booking.created_at);
    if (!isValid(date)) continue;

    const bucket = buckets.get(format(date, "yyyy-MM-dd"));
    if (!bucket) continue;

    bucket.totalSales += toSafeNumber(booking.total_price);
    bucket.extrasSales += toSafeNumber(booking.extras_price);
  }

  return data;
}

const Card = styled.section`
  min-width: 0;
  padding: var(--space-5);
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
`;

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
`;

const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
`;

const Legend = styled.ul`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-4);
`;

const LegendRow = styled.li`
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;

const LegendDot = styled.span`
  width: var(--space-3);
  height: var(--space-3);
  flex-shrink: 0;
  border-radius: var(--radius-full);
  background-color: ${({ $color }) => $color};
`;

const ChartFrame = styled.div`
  width: 100%;
  min-width: 0;
  height: calc(var(--space-16) * 5);
  font-family: var(--font-body);

  & .recharts-cartesian-axis-tick-value {
    fill: var(--text-secondary);
    font-size: var(--text-base);
  }
`;

export default function SalesChart({ recentBookings, numDays }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const data = getDailySalesData(recentBookings, numDays);
  const start = data[0].date;
  const end = data[data.length - 1].date;
  const totalFill = `totalSalesFill-${id}`;
  const extrasFill = `extrasSalesFill-${id}`;

  return (
    <Card>
      <Header>
        <TitleGroup>
          <Heading as="h3">Sales</Heading>
          <Text>{format(start, "MMM d")} – {format(end, "MMM d, yyyy")}</Text>
        </TitleGroup>
        <Legend aria-label="Sales series">
          <LegendRow>
            <LegendDot $color="var(--violet-500)" aria-hidden="true" />
            <Text as="span">Total sales</Text>
          </LegendRow>
          <LegendRow>
            <LegendDot $color="var(--green-500)" aria-hidden="true" />
            <Text as="span">Extras sales</Text>
          </LegendRow>
        </Legend>
      </Header>
      {!recentBookings?.length ? (
        <EmptyState
          variant="plain"
          title="No sales data"
          message="No bookings were created during this period."
        />
      ) : (
        <ChartFrame>
          <AreaChart data={data} responsive width="100%" height="100%" accessibilityLayer>
            <defs>
              <linearGradient id={totalFill} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--violet-500)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="var(--violet-500)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id={extrasFill} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--green-500)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="var(--green-500)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border-default)" strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
              tick={{ fill: "var(--text-secondary)" }}
            />
            <YAxis
              domain={[0, "auto"]}
              width="auto"
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => currencyAxis.format(value)}
              tick={{ fill: "var(--text-secondary)" }}
            />
            <Tooltip
              content={<SalesTooltip />}
              cursor={{ stroke: "var(--border-strong)" }}
            />
            <Area
              type="monotone"
              dataKey="totalSales"
              name="Total sales"
              stroke="var(--violet-500)"
              fill={`url(#${totalFill})`}
              dot={false}
              activeDot
            />
            <Area
              type="monotone"
              dataKey="extrasSales"
              name="Extras sales"
              stroke="var(--green-500)"
              fill={`url(#${extrasFill})`}
              dot={false}
              activeDot
            />
          </AreaChart>
        </ChartFrame>
      )}
    </Card>
  );
}

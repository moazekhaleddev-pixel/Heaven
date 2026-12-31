import styled from "styled-components";
import { Label, Pie, PieChart, Tooltip } from "recharts";
import EmptyState from "../../ui/EmptyState";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import StayDurationTooltip from "./StayDurationTooltip";

const buckets = [
  { name: "2 nights", min: 2, max: 2, fill: "var(--sale)" },
  { name: "3 nights", min: 3, max: 3, fill: "var(--amber-500)" },
  { name: "4–5 nights", min: 4, max: 5, fill: "var(--green-300)" },
  { name: "6–7 nights", min: 6, max: 7, fill: "var(--green-500)" },
  { name: "8–14 nights", min: 8, max: 14, fill: "var(--blue-500)" },
];

function getStayDurationData(recentStays) {
  const data = buckets.map(({ name, fill }) => ({ name, fill, value: 0 }));

  for (const stay of recentStays ?? []) {
    const nights = stay?.nights_num;
    if (!Number.isInteger(nights)) continue;

    const index = buckets.findIndex(({ min, max }) => nights >= min && nights <= max);
    if (index !== -1) data[index].value += 1;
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

const ChartLayout = styled.div`
  display: flex;
  flex-direction: ${({ $legendPosition }) => $legendPosition === "side" ? "row" : "column"};
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  margin-top: var(--space-4);
`;

const ChartFrame = styled.div`
  width: calc(var(--space-16) * 3);
  max-width: 100%;
  aspect-ratio: 1;
  flex-shrink: 0;
`;

const CenterValue = styled.text`
  fill: var(--text-primary);
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  font-weight: var(--weight-bold);
`;

const CenterCaption = styled.text`
  fill: var(--text-secondary);
  font-family: var(--font-body);
  font-size: var(--text-sm);
`;

const Legend = styled.ul`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: calc(var(--space-16) * 2.5);
  max-width: 100%;
`;

const LegendRow = styled.li`
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;

const LegendDot = styled.span`
  flex-shrink: 0;
  width: var(--space-3);
  height: var(--space-3);
  border-radius: var(--radius-full);
  background-color: ${({ $fill }) => $fill};
`;

const LegendCount = styled(Text)`
  margin-left: auto;
  font-variant-numeric: tabular-nums;
`;

export default function StayDurationChart({ recentStays, legendPosition }) {
  const data = getStayDurationData(recentStays);
  const total = data.reduce((sum, bucket) => sum + bucket.value, 0);

  return (
    <Card>
      <Heading as="h3">Stay duration summary</Heading>
      {total === 0 ? (
        <EmptyState
          variant="plain"
          title="No stay durations"
          message="No stays between 2 and 14 nights were found for this period."
        />
      ) : (
        <ChartLayout $legendPosition={legendPosition}>
          <ChartFrame>
            <PieChart responsive width="100%" height="100%" accessibilityLayer>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="65%"
                outerRadius="95%"
                startAngle={90}
                endAngle={-270}
                paddingAngle={2}
                stroke="none"
              >
                <Label
                  position="center"
                  content={({ viewBox }) => {
                    if (!viewBox) return null;
                    const { cx, cy } = viewBox;

                    return (
                      <g textAnchor="middle">
                        <CenterValue x={cx} y={cy} dominantBaseline="central">
                          {total}
                        </CenterValue>
                        <CenterCaption x={cx} y={cy} dy="1.8em">
                          stays
                        </CenterCaption>
                      </g>
                    );
                  }}
                />
              </Pie>
              <Tooltip content={<StayDurationTooltip />} />
            </PieChart>
          </ChartFrame>
          <Legend>
            {data.map(({ name, value, fill }) => (
              <LegendRow key={name}>
                <LegendDot $fill={fill} aria-hidden="true" />
                <Text as="span" fontSize="var(--text-sm)">{name}</Text>
                <LegendCount as="span" fontSize="var(--text-sm)">{value}</LegendCount>
              </LegendRow>
            ))}
          </Legend>
        </ChartLayout>
      )}
    </Card>
  );
}

import styled from "styled-components";
import { formatCurrency } from "../../utils/helpers";

const seriesColors = {
  "Total sales": "var(--violet-500)",
  "Extras sales": "var(--green-500)",
};

const TooltipContent = styled.div`
  padding: var(--space-2) var(--space-3);
  color: var(--text-primary);
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-body);
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
  display: grid;
  gap: var(--space-2);
`;

const SeriesRow = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;

const Marker = styled.span`
  width: var(--space-3);
  height: var(--space-3);
  flex-shrink: 0;
  border-radius: var(--radius-full);
  background-color: ${({ $color }) => $color};
`;

const Value = styled.span`
  margin-left: auto;
  font-variant-numeric: tabular-nums;
`;

export default function SalesTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <TooltipContent>
      <div>{label}</div>
      {payload.map(({ name, value }) => (
        <SeriesRow key={name}>
          <Marker $color={seriesColors[name]} aria-hidden="true" />
          <span>{name}</span>
          <Value>{formatCurrency(value)}</Value>
        </SeriesRow>
      ))}
    </TooltipContent>
  );
}

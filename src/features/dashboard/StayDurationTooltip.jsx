import styled from "styled-components";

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
`;

export default function StayDurationTooltip({ active, payload }) {
  const bucket = payload?.[0]?.payload;

  if (!active || !bucket || !Number.isFinite(bucket.value)) return null;

  return <TooltipContent>{bucket.name} — {bucket.value}</TooltipContent>;
}

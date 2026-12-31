import styled, { css } from "styled-components";

const shimmer = css`
  background-image: linear-gradient(
    90deg,
    var(--skeleton-base) 0px,
    var(--skeleton-highlight) 50%,
    var(--skeleton-base) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
`;

const Card = styled.section`
  min-width: 0;
  padding: var(--space-5);
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
`;

const SkeletonBlock = styled.div`
  width: ${({ $width }) => $width || "100%"};
  max-width: 100%;
  height: ${({ $height }) => $height || "var(--space-5)"};
  border-radius: var(--radius-full);
  ${shimmer}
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

const DonutPlaceholder = styled.div`
  position: relative;
  flex-shrink: 0;
  width: calc(var(--space-16) * 3);
  max-width: 100%;
  aspect-ratio: 1;
  border-radius: var(--radius-full);
  ${shimmer}

  &::after {
    position: absolute;
    inset: var(--space-5);
    border-radius: var(--radius-full);
    background-color: var(--bg-surface);
    content: "";
  }
`;

const LegendPlaceholders = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: calc(var(--space-16) * 2.5);
  max-width: 100%;
`;

const rows = Array.from({ length: 5 }, (_, index) => index);

export default function StayDurationSkeleton({ legendPosition = "bottom" }) {
  return (
    <Card aria-hidden="true">
      <SkeletonBlock $width="calc(var(--space-16) * 2.5)" $height="var(--space-6)" />
      <ChartLayout $legendPosition={legendPosition}>
        <DonutPlaceholder />
        <LegendPlaceholders>
          {rows.map((row) => (
            <SkeletonBlock key={row} $width={row % 2 ? "75%" : "90%"} $height="var(--space-6)" />
          ))}
        </LegendPlaceholders>
      </ChartLayout>
    </Card>
  );
}

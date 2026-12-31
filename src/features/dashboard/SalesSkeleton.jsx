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
  height: ${({ $height }) => $height || "var(--space-2)"};
  border-radius: var(--radius-full);
  ${shimmer}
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
  min-width: 0;
  max-width: 100%;
`;

const Legend = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-4);
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;

const ChartFrame = styled.div`
  display: grid;
  grid-template-columns: var(--space-8) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr) auto;
  gap: var(--space-2);
  width: 100%;
  min-width: 0;
  height: calc(var(--space-16) * 5);
`;

const YAxis = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
`;

const PlotPlaceholder = styled.div`
  min-width: 0;
  border-radius: var(--radius-md);
  ${shimmer}
`;

const XAxis = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  align-items: center;
  justify-items: center;
  gap: var(--space-1);
  min-width: 0;
`;

const yTicks = Array.from({ length: 5 }, (_, index) => index);
const xTicks = Array.from({ length: 7 }, (_, index) => index);

export default function SalesSkeleton() {
  return (
    <Card aria-hidden="true">
      <Header>
        <TitleGroup>
          <SkeletonBlock $width="var(--space-16)" $height="var(--space-6)" />
          <SkeletonBlock
            $width="calc(var(--space-16) * 2.5)"
            $height="var(--space-4)"
          />
        </TitleGroup>
        <Legend>
          {[0, 1].map((item) => (
            <LegendItem key={item}>
              <SkeletonBlock $width="var(--space-3)" $height="var(--space-3)" />
              <SkeletonBlock
                $width="calc(var(--space-16) * 1.5)"
                $height="var(--space-3)"
              />
            </LegendItem>
          ))}
        </Legend>
      </Header>
      <ChartFrame>
        <YAxis>
          {yTicks.map((tick) => (
            <SkeletonBlock key={tick} $width="var(--space-8)" />
          ))}
        </YAxis>
        <PlotPlaceholder />
        <div />
        <XAxis>
          {xTicks.map((tick) => (
            <SkeletonBlock key={tick} $width="var(--space-6)" />
          ))}
        </XAxis>
      </ChartFrame>
    </Card>
  );
}

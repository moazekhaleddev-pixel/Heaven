import styled, { css } from "styled-components";
import Stats from "./Stats";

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

const StatSkeleton = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-6);
  padding: var(--space-8) var(--space-6);
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
`;

const SkeletonCircle = styled.div`
  flex-shrink: 0;
  width: calc(var(--space-16) + var(--space-6));
  height: calc(var(--space-16) + var(--space-6));
  border-radius: var(--radius-full);
  ${shimmer}
`;

const SkeletonText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-1);
  min-width: 0;
`;

const SkeletonTitle = styled.div`
  width: calc(var(--space-16) * 2);
  max-width: 100%;
  height: var(--space-5);
  border-radius: var(--radius-full);
  ${shimmer}
`;

const SkeletonValue = styled.div`
  width: calc(var(--space-16) * 3.5);
  max-width: 100%;
  height: var(--space-10);
  border-radius: var(--radius-full);
  ${shimmer}
`;

export default function StatsSkeleton() {
  return (
    <Stats>
      {Array.from({ length: 4 }, (_, index) => (
        <StatSkeleton key={index}>
          <SkeletonCircle />
          <SkeletonText>
            <SkeletonTitle />
            <SkeletonValue />
          </SkeletonText>
        </StatSkeleton>
      ))}
    </Stats>
  );
}

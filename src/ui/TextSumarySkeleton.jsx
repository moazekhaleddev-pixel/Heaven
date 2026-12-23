import styled, { css } from "styled-components";

const skeletonAnimation = css`
  background: linear-gradient(
    90deg,
    var(--skeleton-base) 25%,
    var(--skeleton-highlight) 50%,
    var(--skeleton-base) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
`;

const SkeletonLine = styled.span`
  height: ${(props) => props.$height || "1.5rem"};
  width: ${(props) => props.$width || "100%"};
  border-radius: var(--radius-xs);
  ${skeletonAnimation}
`;

export default function TextSummarySkeleton() {
  return <SkeletonLine $width="18rem" $height="1.6rem" />;
}

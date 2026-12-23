import styled, { css } from "styled-components";

const shimmerEffect = css`
  background: linear-gradient(
    90deg,
    var(--skeleton-base) 25%,
    var(--skeleton-highlight) 50%,
    var(--skeleton-base) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
`;

const StyledImageSkeleton = styled.div`
  width: ${(props) => props.$width || "100%"};
  height: ${(props) => props.$height || "18rem"};
  position: ${(props) => (props.$absolute ? "absolute" : "relative")};
  inset: ${(props) => (props.$absolute ? "0" : "auto")};
  ${shimmerEffect}
`;

export default function ImageSkeleton({ width, height, absolute = false }) {
  return (
    <StyledImageSkeleton
      $width={width}
      $height={height}$absolute={absolute}
    />
  );
}
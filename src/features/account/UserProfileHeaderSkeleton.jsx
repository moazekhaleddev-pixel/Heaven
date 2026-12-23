import styled from "styled-components";
import { StyledProfileHeader, UserInfo } from "./ProfileHeaderStyles";

const SkeletonElement = styled.div`
  width: ${({ $width }) => $width || "100%"};
  max-width: 100%;
  height: ${({ $height }) => $height || "2.4rem"};
  border-radius: ${({ $radius }) => $radius || "var(--radius-sm)"};
  flex-shrink: 0;

  background: linear-gradient(
    90deg,
    var(--skeleton-base) 0%,
    var(--skeleton-highlight) 50%,
    var(--skeleton-base) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
`;

export default function UserProfileHeaderSkeleton() {
  return (
    <StyledProfileHeader aria-busy="true" aria-label="Loading user profile">
      <SkeletonElement
        $width="5rem"
        $height="5rem"
        $radius="var(--radius-full)"
      />
      <UserInfo>
        <SkeletonElement $width="18rem" $height="2.2rem" />
        <SkeletonElement $width="22rem" $height="1.6rem" />
      </UserInfo>
    </StyledProfileHeader>
  );
}

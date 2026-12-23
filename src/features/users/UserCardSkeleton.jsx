import styled, { css } from "styled-components";
import CardList from "../../ui/CardList";

const shimmer = css`
  background-image: linear-gradient(
    90deg,
    var(--skeleton-base) 0%,
    var(--skeleton-highlight) 50%,
    var(--skeleton-base) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
`;

const SkeletonLine = styled.div`
  width: ${({ $width }) => $width || "100%"};
  height: ${({ $height }) => $height || "2rem"};
  border-radius: var(--radius-sm);
  ${shimmer}
`;

const SkeletonCard = styled(CardList.Card)`
  min-height: 10rem;
`;

const IdentityRow = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
`;

const AvatarSkeleton = styled(SkeletonLine)`
  flex: 0 0 auto;
  width: 4rem;
  height: 4rem;
  border-radius: var(--radius-full);
`;

const ActionSkeleton = styled(SkeletonLine)`
  width: 4rem;
  height: 4rem;
`;

export default function UserCardSkeleton({ cardsCount = 4 }) {
  return (
    <CardList.List>
      {Array.from({ length: cardsCount }, (_, index) => (
        <SkeletonCard key={index}>
          <CardList.Row>
            <IdentityRow>
              <AvatarSkeleton />
              <SkeletonLine $width="14rem" />
            </IdentityRow>
            <ActionSkeleton />
          </CardList.Row>
          <SkeletonLine $width="20rem" $height="1.8rem" />
        </SkeletonCard>
      ))}
    </CardList.List>
  );
}

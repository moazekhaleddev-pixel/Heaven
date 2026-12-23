import styled, { css } from "styled-components";

// 1. شبكة الكروت المتجاوبة (نفس اللي في CabinList بالظبط)
const SkeletonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(min(100%, var(--card-min-width)), 1fr)
  );
  gap: var(--space-6);
  margin-top: var(--space-8);
`;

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

const Card = styled.div`
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-width: var(--card-min-width);
  box-shadow: var(--shadow-sm);
`;

const ImageArea = styled.div`
  position: relative;
  width: 100%;
  height: 18rem;
  ${skeletonAnimation}
`;

const GuestBadge = styled.div`
  position: absolute;
  bottom: var(--space-2);
  right: var(--space-3);
  width: 11rem;
  height: 2.6rem;
  border-radius: var(--radius-full);
  background: var(--bg-surface-2);
  ${skeletonAnimation}
`;

const Content = styled.div`
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
`;

const Title = styled.div`
  width: 60%;
  height: 2.2rem;
  border-radius: var(--radius-xs);
  ${skeletonAnimation}
`;

const DescriptionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-top: var(--space-1);
`;

const DescriptionLine = styled.div`
  width: ${(props) => props.$width || "100%"};
  height: 1.3rem;
  border-radius: var(--radius-xs);
  ${skeletonAnimation}
`;

const PriceArea = styled.div`
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
  margin-top: var(--space-3);
`;

const Price = styled.div`
  width: 7rem;
  height: 2.8rem;
  border-radius: var(--radius-xs);
  ${skeletonAnimation}
`;

const PriceUnit = styled.div`
  width: 4rem;
  height: 1.4rem;
  border-radius: var(--radius-xs);
  ${skeletonAnimation}
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-4);
`;

const EditButton = styled.div`
  flex: 1;
  height: var(--control-height-sm);
  border-radius: var(--radius-sm);
  border: var(--border);
  ${skeletonAnimation}
`;

const DeleteButton = styled.div`
  width: var(--control-height-sm);
  height: var(--control-height-sm);
  border-radius: var(--radius-sm);
  border: var(--border);
  ${skeletonAnimation}
`;

export default function CabinCardSkeleton() {
  return (
    <SkeletonGrid>
      {Array.from({ length: 5 }).map((_, index) => (
        <Card key={index}>
          <ImageArea>
            <GuestBadge />
          </ImageArea>

          <Content>
            <Title />

            <DescriptionWrapper>
              <DescriptionLine $width="100%" />
              <DescriptionLine $width="75%" />
            </DescriptionWrapper>

            <PriceArea>
              <Price />
              <PriceUnit />
            </PriceArea>

            <ButtonGroup>
              <EditButton />
              <DeleteButton />
            </ButtonGroup>
          </Content>
        </Card>
      ))}
    </SkeletonGrid>
  );
}
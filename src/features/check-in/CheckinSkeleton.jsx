import styled, { keyframes } from "styled-components";

/* 1. أنيميشن الـ Shimmer الهادي للـ Dark Mode */
const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

/* 2. البلوك الأساسي اللي هنبني بيه أي عنصر بيحمل */
const SkeletonBox = styled.div`
  width: ${(props) => props.$w || "100%"};
  height: ${(props) => props.$h || "1.6rem"};
  border-radius: ${(props) => props.$rad || "var(--radius-sm, 6px)"};
  background: linear-gradient(
    90deg,
    var(--bg-surface-2) 25%,
    rgba(255, 255, 255, 0.06) 50%,
    var(--bg-surface-2) 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.6s infinite linear;
  flex-shrink: 0;
`;

/* 3. الـ Layout بتاع الصفحة (نفس تقسيمة الصفحة الحقيقية) */
const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4, 2rem);
  max-width: 85rem;
  width: 100%;
  margin: 0 auto;
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3, 1.6rem);
`;

const Card = styled.div`
  background-color: var(--bg-surface);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-lg, 12px);
  overflow: hidden;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4, 2rem);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

const GuestInfo = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3, 1.4rem);
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => props.$gap || "0.8rem"};
  width: ${(props) => props.$w || "auto"};
`;

const DetailsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const DetailCell = styled.div`
  display: flex;
  align-items: flex-start;
  gap: var(--space-2, 1rem);
  padding: var(--space-4, 2rem);

  &:not(:last-child) {
    border-right: 1px solid rgba(255, 255, 255, 0.08);
  }

  @media (max-width: 768px) {
    &:not(:last-child) {
      border-right: none;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
  }
`;

const OptionCard = styled(Card)`
  display: flex;
  align-items: center;
  gap: var(--space-3, 1.6rem);
  padding: var(--space-4, 2rem);
`;

const FooterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-3, 1.6rem);
  flex-wrap: wrap;
`;

export default function CheckinSkeleton() {
  return (
    <Container aria-busy="true" aria-label="Loading check-in details">

      {/* Main Booking Summary Card */}
      <Card>
        <CardHeader>
          <GuestInfo>
            <SkeletonBox $w="4.4rem" $h="4.4rem" $rad="var(--radius-full)" />
            <Stack $gap="0.6rem">
              <SkeletonBox $w="18rem" $h="1.8rem" />
              <SkeletonBox $w="14rem" $h="1.3rem" />
            </Stack>
          </GuestInfo>
          <SkeletonBox $w="12rem" $h="2.8rem" $rad="var(--radius-full)" />
        </CardHeader>

        <DetailsGrid>
          {/* Cabin */}
          <DetailCell>
            <SkeletonBox $w="2rem" $h="2rem" />
            <Stack>
              <SkeletonBox $w="5rem" $h="1.2rem" />
              <SkeletonBox $w="9rem" $h="1.6rem" />
            </Stack>
          </DetailCell>

          {/* Stay */}
          <DetailCell>
            <SkeletonBox $w="2rem" $h="2rem" />
            <Stack>
              <SkeletonBox $w="4rem" $h="1.2rem" />
              <SkeletonBox $w="15rem" $h="1.6rem" />
              <SkeletonBox $w="11rem" $h="1.3rem" />
            </Stack>
          </DetailCell>

          {/* Total amount */}
          <DetailCell>
            <SkeletonBox $w="2rem" $h="2rem" />
            <Stack>
              <SkeletonBox $w="8rem" $h="1.2rem" />
              <SkeletonBox $w="11rem" $h="2.6rem" />
              <SkeletonBox $w="9rem" $h="1.3rem" />
            </Stack>
          </DetailCell>
        </DetailsGrid>
      </Card>

      {/* Add Breakfast Card */}
      <OptionCard>
        <SkeletonBox $w="2.2rem" $h="2.2rem" />
        <SkeletonBox $w="3.8rem" $h="3.8rem" $rad="var(--radius-md, 8px)" />
        <Stack $w="100%">
          <SkeletonBox $w="22rem" $h="1.6rem" />
          <SkeletonBox $w="18rem" $h="1.3rem" />
        </Stack>
      </OptionCard>

      {/* Confirm Payment Card */}
      <OptionCard>
        <SkeletonBox $w="2.2rem" $h="2.2rem" />
        <SkeletonBox $w="3.8rem" $h="3.8rem" $rad="var(--radius-md, 8px)" />
        <Stack $w="100%">
          <SkeletonBox $w="16rem" $h="1.6rem" />
          <SkeletonBox $w="80%" $h="1.3rem" />
        </Stack>
      </OptionCard>

      {/* Footer Info + Submit Button */}
      <FooterRow>
        <SkeletonBox $w="26rem" $h="1.5rem" />
        <SkeletonBox $w="20rem" $h="4.2rem" $rad="var(--radius-md, 8px)" />
      </FooterRow>
    </Container>
  );
}
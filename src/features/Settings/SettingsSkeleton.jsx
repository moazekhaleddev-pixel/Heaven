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

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-10);
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
`;

const HeaderBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-6);
`;

const Card = styled.div`
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  box-shadow: var(--shadow-sm);
`;

const IconSkeleton = styled.div`
  width: 3.5rem;
  height: 3.5rem;
  border-radius: var(--radius-md);
  ${skeletonAnimation}
`;

const SkeletonLine = styled.div`
  height: ${(props) => props.$height || "1.5rem"};
  width: ${(props) => props.$width || "100%"};
  border-radius: var(--radius-xs);
  ${skeletonAnimation}
`;

const ValueRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
  margin-top: var(--space-2);
`;
function SettingCardSkeleton() {
  return (
    <Card>
      <IconSkeleton />

      <SkeletonLine $width="85\%" $height="1.6rem" />

      <ValueRow>
        <SkeletonLine $width="4rem" $height="2.4rem" />
        <SkeletonLine $width="4.5rem" $height="1.2rem" />
      </ValueRow>

      <SkeletonLine
        $width="90\%"
        $height="1.2rem"
        style={{ marginTop: "var(--space-2)" }}
      />
    </Card>
  );
}

export default function SettingsSkeleton() {
  return (
    <Container>
      <Section>
        <HeaderBox>
          <SkeletonLine $width="14rem" $height="2.2rem" />
          <SkeletonLine $width="18rem" $height="1.2rem" />
        </HeaderBox>
        <Grid>
          <SettingCardSkeleton />
          <SettingCardSkeleton />
          <SettingCardSkeleton />
        </Grid>
      </Section>

      <Section>
        <HeaderBox>
          <SkeletonLine $width="10rem" $height="2.2rem" />
          <SkeletonLine $width="16rem" $height="1.2rem" />
        </HeaderBox>
        <Grid>
          <SettingCardSkeleton />
        </Grid>
      </Section>
    </Container>
  );
}

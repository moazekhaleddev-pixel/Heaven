import styled from "styled-components";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import StaysTable from "./StaysTable";
import StaysCards from "./StaysCards";
import StayDurationChart from "./StayDurationChart";
import StaysSkeleton from "./StaysSkeleton";

const SectionGrid = styled.div`
  display: grid;
  grid-template-columns: ${({ $isRowLayout }) => $isRowLayout ? "minmax(0, 3fr) minmax(0, 2fr)" : "minmax(0, 1fr)"};
  align-items: start;
  gap: var(--space-6);

  & > * {
    min-width: 0;
  }
`;

const ContentPanel = styled.section`
  min-width: 0;
  overflow: hidden;
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
`;

const PanelHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-5);
  border-bottom: var(--border);
`;

const CardsArea = styled.div`
  padding: var(--space-4);
`;

export default function StaysSection({ confirmedStays, recentStays, isLoading }) {
  const isWide = useMediaQuery("(min-width: 1440px)");
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const isTablet = useMediaQuery("(min-width: 640px)");

  const showTable = isWide || (!isDesktop && isTablet);
  const isRowLayout = isWide || isDesktop;
  const variant = showTable ? "table" : "cards";
  const legendPosition = showTable ? "side" : "bottom";

  return (
    <SectionGrid $isRowLayout={isRowLayout}>
      {isLoading ? (
        <StaysSkeleton variant={variant} legendPosition={legendPosition} />
      ) : (
        <>
          <ContentPanel>
            <PanelHeader>
              <Heading as="h3">Confirmed stays</Heading>
              <Text fontSize="var(--text-sm)">
                {confirmedStays?.length ?? 0} checked-in or checked-out stays
              </Text>
            </PanelHeader>
            {showTable ? (
              <StaysTable confirmedStays={confirmedStays} />
            ) : (
              <CardsArea>
                <StaysCards confirmedStays={confirmedStays} />
              </CardsArea>
            )}
          </ContentPanel>
          <StayDurationChart recentStays={recentStays} legendPosition={legendPosition} />
        </>
      )}
    </SectionGrid>
  );
}

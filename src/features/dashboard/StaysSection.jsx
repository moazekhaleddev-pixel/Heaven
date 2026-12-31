import styled from "styled-components";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import StaysTable from "./StaysTable";
import StaysCards from "./StaysCards";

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

export default function StaysSection({ todaysStays, variant }) {
  return (
    <ContentPanel>
      <PanelHeader>
        <Heading as="h3">Today's activity</Heading>
        <Text>
          {todaysStays?.length ?? 0} bookings with a check-in or check-out today
        </Text>
      </PanelHeader>
      {variant === "table" ? (
        <StaysTable todaysStays={todaysStays} />
      ) : (
        <CardsArea>
          <StaysCards todaysStays={todaysStays} />
        </CardsArea>
      )}
    </ContentPanel>
  );
}

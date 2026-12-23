import styled from "styled-components";

const StyledCardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

const StyledCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-6);
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
`;

const StyledCardRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StyledCardGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
`;

export default function CardList({ children ,style }) {
  return <StyledCardList style={style}>{children}</StyledCardList>;
}

CardList.Card = StyledCard;
CardList.List = StyledCardList;
CardList.Row = StyledCardRow;
CardList.Group = StyledCardGroup;
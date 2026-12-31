import styled, { css } from "styled-components";
import Table from "../../ui/Table";
import CardList from "../../ui/CardList";
import StaysTable from "./StaysTable";

const shimmer = css`
  background-image: linear-gradient(
    90deg,
    var(--skeleton-base) 0px,
    var(--skeleton-highlight) 50%,
    var(--skeleton-base) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
`;

const SkeletonBlock = styled.div`
  flex-shrink: 0;
  width: ${({ $width }) => $width || "100%"};
  max-width: 100%;
  height: ${({ $height }) => $height || "var(--space-5)"};
  border-radius: var(--radius-full);
  ${shimmer}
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

const SkeletonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 0;
`;

const CardsArea = styled.div`
  padding: var(--space-4);
`;

const tableRows = Array.from({ length: 5 }, (_, index) => index);
const cards = Array.from({ length: 3 }, (_, index) => index);
const { grid, minWidth, columns } = StaysTable.config;

export default function StaysSkeleton({ variant }) {
  return (
    <ContentPanel aria-hidden="true">
      <PanelHeader>
        <SkeletonBlock $width="calc(var(--space-16) * 1.25)" $height="var(--space-6)" />
        <SkeletonBlock $width="calc(var(--space-16) * 2.5)" $height="var(--space-5)" />
      </PanelHeader>
      {variant === "table" ? (
        <Table grid={grid} minWidth={minWidth} embedded>
          <Table.TableHeader>
            {columns.map((column) => <div key={column || "menu"}>{column}</div>)}
          </Table.TableHeader>
          <Table.TableBody
            data={tableRows}
            render={(row) => (
              <Table.TableRow key={row}>
                <SkeletonBlock $width="calc(var(--space-16) * 0.75)" $height="var(--space-6)" />
                <SkeletonGroup>
                  <SkeletonBlock $width="85%" $height="var(--space-6)" />
                  <SkeletonBlock $width="65%" />
                </SkeletonGroup>
                <SkeletonGroup>
                  <SkeletonBlock $width="90%" $height="var(--space-6)" />
                  <SkeletonBlock $width="75%" />
                </SkeletonGroup>
                <SkeletonBlock $width="calc(var(--space-16) * 1.5)" $height="var(--space-8)" />
                <SkeletonBlock $width="calc(var(--space-16) * 1.25)" $height="var(--space-6)" />
                <SkeletonBlock $width="var(--space-8)" $height="var(--space-8)" />
              </Table.TableRow>
            )}
          />
        </Table>
      ) : (
        <CardsArea>
          <CardList>
            {cards.map((card) => (
              <CardList.Card key={card}>
                <CardList.Row>
                  <SkeletonBlock $width="var(--space-6)" $height="var(--space-6)" />
                  <SkeletonBlock $width="var(--space-8)" $height="var(--space-8)" />
                </CardList.Row>
                <CardList.Group>
                  <SkeletonBlock $width="calc(var(--space-16) * 1.5)" $height="var(--space-6)" />
                  <SkeletonBlock $width="var(--space-16)" />
                </CardList.Group>
                <CardList.Group>
                  <SkeletonBlock $width="calc(var(--space-16) * 1.75)" $height="var(--space-6)" />
                  <SkeletonBlock $width="calc(var(--space-16) * 1.25)" />
                </CardList.Group>
                <CardList.Row>
                  <SkeletonBlock $width="calc(var(--space-16) * 1.5)" $height="var(--space-8)" />
                  <SkeletonBlock $width="var(--space-10)" $height="var(--space-6)" />
                </CardList.Row>
              </CardList.Card>
            ))}
          </CardList>
        </CardsArea>
      )}
    </ContentPanel>
  );
}

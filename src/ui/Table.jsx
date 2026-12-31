import { createContext, useContext } from "react";
import styled from "styled-components";

const StyledTable = styled.div`
  border: ${({ $embedded }) => $embedded ? "none" : "var(--border)"};
  font-size: var(--text-base);
  background-color: var(--bg-surface);
  border-radius: ${({ $embedded }) => $embedded ? 0 : "var(--radius-lg)"};
  overflow-x: auto;
  overflow: auto;
  width: 100%;

  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-track {
    background-color: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--border-strong);
    border-radius: var(--radius-full);
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: var(--text-muted);
  }
`;

const CommonRow = styled.div`
  display: grid;
  grid-template-columns: ${(props) => props.$grid};
  column-gap: ${({ $embedded }) => $embedded ? "var(--space-1)" : "var(--space-6)"};
  align-items: center;
  transition: none;
  min-width: ${({ $minWidth }) => $minWidth || "104rem"};
`;

const StyledTableHeader = styled(CommonRow)`
  padding: ${({ $embedded }) => $embedded ? "var(--space-2)" : "var(--space-4) var(--space-6)"};
  color: var(--text-secondary);
  background-color: var(--bg-surface-2);
  border-bottom: var(--border);
  text-transform: uppercase;
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-wide);
`;

const StyledTableRow = styled(CommonRow)`
  padding: ${({ $embedded }) => $embedded ? "var(--space-2)" : "var(--space-3) var(--space-6)"};
  background-color: var(--bg-surface);

  &:not(:last-child) {
    border-bottom: var(--border);
  }
  &:hover{
    background-color: var(--bg-surface-2);
  }
  transition: all 0.3s;
`;

const StyledTableBody = styled.section`
  margin: var(--space-0);
`;

const TableContext = createContext();

const Empty = styled.div`
  width: 100%;
  min-width: ${({ $minWidth }) => $minWidth || "104rem"};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-3) var(--space-6);
  background-color: var(--bg-surface-2);
  font-size: var(--text-lg);
`;
export default function Table({ grid, children, style, minWidth, embedded = false }) {
  return (
    <TableContext.Provider value={{ grid, minWidth, embedded }}>
      <StyledTable style={style} role="table" $embedded={embedded}>
        {children}
      </StyledTable>
    </TableContext.Provider>
  );
}

function TableHeader({ children }) {
  const { grid, minWidth, embedded } = useContext(TableContext);
  return (
    <StyledTableHeader role="rowgroup" as="header" $grid={grid} $minWidth={minWidth} $embedded={embedded}>
      {children}
    </StyledTableHeader>
  );
}

function TableRow({ children }) {
  const { grid, minWidth, embedded } = useContext(TableContext);
  return (
    <StyledTableRow role="row" $grid={grid} $minWidth={minWidth} $embedded={embedded}>
      {children}
    </StyledTableRow>
  );
}

function TableBody({ data, render, empty }) {
  const { minWidth } = useContext(TableContext);
  if (!data || data.length === 0)
    return (
      <StyledTableBody role="rowgroup">
        <Empty $minWidth={minWidth}>{empty}</Empty>
      </StyledTableBody>
    );

  return <StyledTableBody role="rowgroup">{data.map(render)}</StyledTableBody>;
}

Table.TableHeader = TableHeader;
Table.TableBody = TableBody;
Table.TableRow = TableRow;

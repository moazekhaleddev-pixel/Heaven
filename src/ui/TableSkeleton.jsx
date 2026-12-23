import styled from "styled-components";
import Table from "./Table";

const SkeletonItem = styled.div`
  width: 100%;
  height: ${({ $height }) => $height || "2.4rem"};
  border-radius: var(--radius-sm);

  background-image: linear-gradient(
    90deg,
    var(--skeleton-base) 0px,
    var(--skeleton-highlight) 50%,
    var(--skeleton-base) 100%
  );

  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
`;

export default function TableSkeleton({ rowsCount = 5, columnsCount = 6 }) {
  const skeletons = Array.from({ length: rowsCount }, (_, index) => index);
  const columns = Array.from({ length: columnsCount }, (_, index) => index);

  return (
    <Table.TableBody
    data={skeletons}  
      render={(_, index) => (
        <Table.TableRow key={index}>
          {columns.map((column) => (
            <SkeletonItem key={column} $height="4rem" />
          ))}
        </Table.TableRow>
      )}
    />
  );
}

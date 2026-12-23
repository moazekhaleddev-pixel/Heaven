import styled, { css } from "styled-components";
import Btn from "./Btn";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "react-router-dom";

const StyledPagination = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-2);
`;

const StyledPageBtn = styled(Btn)`
  color: black;
  width: 40px;
  height: 40px;
  cursor: auto;
  &:hover {
    background-color: var() var(--brand);
  }
`;

const StyledArrowBtn = styled(Btn)`
  ${({ $isDisabled }) => css`
    opacity: ${$isDisabled ? "0.7 " : "1"};
  `}
  width: 40px;
  height: 40px;
`;
export default function Pagination({ pageSize, count = 0 }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = +searchParams.get("page") || 1;
  const pages = Math.ceil(count / pageSize);
  const nextPage = () => {
    if (page >= pages) return;
    if (!pages) return;
    searchParams.set("page", page + 1);
    setSearchParams(searchParams);
  };
  const prevPage = () => {
    if (page <= 1) return;
    if (!pages) return;
    searchParams.set("page", page - 1);
    setSearchParams(searchParams);
  };
  if (pages <= 1) return null;
  return (
    <StyledPagination>
      <StyledArrowBtn
        onClick={prevPage}
        disabled={page <= 1}
        $isDisabled={page <= 1}
      >
        <ChevronLeft strokeWidth={1.25} />
      </StyledArrowBtn>

      <StyledPageBtn variant="primary">{page}</StyledPageBtn>

      <StyledArrowBtn
        onClick={nextPage}
        disabled={page >= pages}
        $isDisabled={page >= pages}
      >
        <ChevronRight strokeWidth={1.25} />
      </StyledArrowBtn>
    </StyledPagination>
  );
}

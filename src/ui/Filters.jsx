import { createContext, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import Btn from "./Btn";

const StyledFiltersList = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
  width: 100%;
`;
const StyledBtn = styled(Btn)`
  &[data-active="active"] {
    background-color: var(--brand) !important;
    color: var(--text-primary-brn) !important;
  }
`;
const FiltersContext = createContext();

function Filters({ paramField, defaultValue, children }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentFilter = searchParams.get(paramField) || defaultValue;
  const handleSetParam = (value) => {
    searchParams.set(paramField, value);
    const page = searchParams.get("page");
    if (page) searchParams.set("page", 1);
    setSearchParams(searchParams);
  };
  return (
    <FiltersContext.Provider
      value={{
        currentFilter,
        handleSetParam,
      }}
    >
      {children}
    </FiltersContext.Provider>
  );
}

function FiltersList({ children }) {
  return <StyledFiltersList>{children}</StyledFiltersList>;
}

function FilterBtn({ value, children }) {
  const { handleSetParam, currentFilter } = useContext(FiltersContext);
  const isActive = currentFilter === value;
  return (
    <StyledBtn
      bgColor="transparent"
      rad="var(--radius-full)"
      fontSize="var(--text-md)"
      onClick={() => handleSetParam(value)}
      data-active={isActive ? "active" : ""}
    >
      {children}
    </StyledBtn>
  );
}

Filters.FiltersList = FiltersList;
Filters.FilterBtn = FilterBtn;

export default Filters;

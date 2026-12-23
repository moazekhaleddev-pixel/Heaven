import { StyledInput } from "./Input";
import { useDebouncing } from "../hooks/useDebouncing";
import styled from "styled-components";
import { X } from "lucide-react";
import Btn from "./Btn";
const StyledSearchBar = styled(StyledInput)`
  padding-left: 4rem;
  padding-right: 4rem;
  width: 100%;
  box-sizing: border-box;
`;
const StyledSearchContainer = styled.div`
  position: relative;
  width: 100%;
  min-width: 0;
`;
const StyledSearchLabel = styled.label`
  position: absolute;
  top: 53%;
  left: 10px;
  transform: translateY(-50%);
`;
const ClearButton = styled(Btn)`
  position: absolute;
  top: 50%;
  right: var(--space-2);
  transform: translateY(-50%);
`;

export default function Search({ placeholder, children, clearable = false }) {
  const { query, setQuery } = useDebouncing();
  return (
    <StyledSearchContainer>
      <StyledSearchLabel htmlFor="search">{children}</StyledSearchLabel>
      <StyledSearchBar
        id="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
      />
      {clearable && query && (
        <ClearButton
          type="button"
          aria-label="Clear search"
          title="Clear search"
          onClick={() => setQuery("")}
          withBorder={false}
          bgColor="transparent"
          padding="var(--space-1)"
          width="auto"
          height="auto"
        >
          <X size={18} />
        </ClearButton>
      )}
    </StyledSearchContainer>
  );
}

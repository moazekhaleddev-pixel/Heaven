import { useSearchParams } from "react-router-dom";
import styled from "styled-components";

const StyledSelect = styled.select`
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-md);
  outline-color: var(--brand-active);
  padding: var(--space-5);
  min-width: 150px;
  width: 100%;
  &:focus {
    border-color: ${({ $error }) =>
      $error ? "var(--red-500)" : "var(--brand-active)"};
  }
  border-color: ${({ $error }) => $error && "var(--red-500)"};
`;

export default function Select({ options, urlField }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentValue = searchParams.get(urlField) || options?.at(0)?.value;
  function handleChange(e) {
    searchParams.set(urlField, e.target.value);
    setSearchParams(searchParams);
  }

  return (
    <div>
      <StyledSelect value={currentValue} onChange={handleChange}>
        {options?.map((o) => (
          <option value={o?.value} key={o?.value}>
            {o?.label}
          </option>
        ))}
      </StyledSelect>
    </div>
  );
}

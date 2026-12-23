import styled from "styled-components";

const StyledCabinsOperations = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  background-color: var(--bg-surface);
  padding: var(--space-5);
  border: var(--border);
  margin-top: 2rem;
  border-radius: var(--radius-lg);
  gap: var(--space-4);
`;
export default function ToolBar({ children }) {

  return <StyledCabinsOperations>{children}</StyledCabinsOperations>;
}

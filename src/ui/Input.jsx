import styled from "styled-components";

export const StyledInput = styled.input`
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
  min-width: 0;
  width: 100%;
  &:focus,
  &:focus-visible {
    border-color: ${({ $error }) =>
      $error ? "var(--red-500)" : "var(--brand-active)"};
    outline: none;
    border-color: var(--border-focus);
    box-shadow: var(--shadow-focus);
  }
  border-color: ${({ $error }) => $error && "var(--red-500)"};
`;
export const StyledLabel = styled.label`
  font-size: var(--text-xl);
  color: var(--text-primary);
  font-weight: var(--weight-bold);
`;

import styled from "styled-components";

const StyledInputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
`;
const Error = styled.span`
  color: var(--red-500);
  font-size: var(--text-base);
`;
export default function InputContainer({ children, error }) {
  return (
    <StyledInputContainer>
      {children}
      {error && <Error>{error}</Error>}
    </StyledInputContainer>
  );
}

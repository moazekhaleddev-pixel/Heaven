import styled, { keyframes } from "styled-components";
import { Loader2 } from "lucide-react";

const rotate = keyframes`
  to {
    transform: rotate(1turn);
  }
`;

const FullPage = styled.div`
  min-height: 100dvh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-page);
`;

const StyledSpinner = styled(Loader2)`
  width: var(--space-16);
  height: var(--space-16);
  color: var(--brand);
  animation: ${rotate} 1.5s infinite linear;
`;

export default function Spinner() {
  return (
    <FullPage>
      <StyledSpinner aria-label="Loading" />
    </FullPage>
  );
}

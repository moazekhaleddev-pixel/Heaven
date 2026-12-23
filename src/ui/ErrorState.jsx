import styled from "styled-components";
import { AlertTriangle } from "lucide-react";
import StateMessage from "./StateMessage";
import Text from "./Text";

const StyledErrorState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  padding: var(--space-12) var(--space-6);
  background-color: var(--bg-surface);
  border: 1px solid var(--danger-soft);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  text-align: center;
  margin: var(--space-8) auto;
  width: 100%;
  max-width: 60rem;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 6.4rem;
  height: 6.4rem;
  border-radius: var(--radius-full);
  background-color: var(--danger-soft);
  color: var(--danger);

  & svg {
    width: var(--space-8);
    height: var(--space-8);
  }
`;

export default function ErrorState({
  message = "An error occurred while fetching data.",
  title = "Something went wrong",
  variant,
}) {
  if (variant === "plain")
    return <StateMessage title={title} description={message} role="alert" />;

  return (
    <StyledErrorState>
      <IconWrapper>
        <AlertTriangle strokeWidth={1.5} />
      </IconWrapper>
      <Text fontSize="var(--text-lg)" fontWeight="var(--weight-medium)">
        {message}
      </Text>
    </StyledErrorState>
  );
}

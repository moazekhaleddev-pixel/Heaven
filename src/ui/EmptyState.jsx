import styled from "styled-components";
import { Inbox } from "lucide-react";
import StateMessage from "./StateMessage";
import Text from "./Text";

const StyledEmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  padding: var(--space-12) var(--space-6);
  background-color: var(--bg-surface);
  border: var(--border);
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
  background-color: var(--bg-surface-2);
  color: var(--text-disabled);

  & svg {
    width: var(--space-8);
    height: var(--space-8);
  }
`;

export default function EmptyState({
  message = "No data could be found.",
  title = "No data found",
  variant,
  children,
}) {
  if (variant === "plain")
    return (
      <StateMessage title={title} description={message} role="status">
        {children}
      </StateMessage>
    );

  return (
    <StyledEmptyState>
      <IconWrapper>
        <Inbox strokeWidth={1.5} />
      </IconWrapper>
      <Text fontSize="var(--text-lg)" fontWeight="var(--weight-medium)">
        {message}
      </Text>
      {children}
    </StyledEmptyState>
  );
}

import styled from "styled-components";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";

const StyledRule = styled.div`
  display: flex;
  flex-direction: column;
  padding: var(--space-5);
  gap: var(--space-2);
  border: var(--border);
  border-radius: var(--radius-md);
  background-color: var(--bg-surface-2);
`;

const StyledIcon = styled.div`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-3);
  background-color: var(--brand-soft);
  border-radius: var(--radius-md);
`;

const StyledValue = styled.div`
  font-size: var(--text-3xl);
  color: var(--text-primary);
  font-weight: var(--weight-bold);
  & span {
    font-size: var(--text-md);
    color: var(--text-secondary);
  }
`;

export default function Rule({ children, value, title, msg, valueTitle }) {
  return (
    <StyledRule>
      <StyledIcon>{children}</StyledIcon>
      <Heading as="h3" margin="var(--space-2) 0 0 0">
        {title}
      </Heading>
      {value ? (
        <StyledValue>
          {value} <span>/{valueTitle}</span>
        </StyledValue>
      ) : (
        <Text as="span" fontSize="var(--text-3xl)" fontWeight="var(--weight-bold)">
          Not Set
        </Text>
      )}
      <Text margin="var(--space-2) 0">{msg}</Text>
    </StyledRule>
  );
}

import styled from "styled-components";
import Btn from "./Btn";
import Heading from "./Heading";
import Text from "./Text";

const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  min-height: 26rem;
  padding: var(--space-8);
  text-align: center;
`;

export default function StateMessage({
  title,
  description,
  actionLabel,
  onAction,
  role,
  children,
}) {
  return (
    <Content role={role}>
      <Heading as="h2">{title}</Heading>
      {description && <Text>{description}</Text>}
      {actionLabel && onAction && (
        <Btn type="button" variant="secondary" onClick={onAction}>
          {actionLabel}
        </Btn>
      )}
      {children}
    </Content>
  );
}

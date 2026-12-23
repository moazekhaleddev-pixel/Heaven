import styled from "styled-components";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";

const StyledRulesList = styled.div`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(min(100%, var(--card-min-width)), 1fr)
  );
  gap: var(--space-6);
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
`;

const StyledListHead = styled.div`
  display: flex;
  flex-direction: column;
`;

export default function SettingsRulesList({ head, p, children }) {
  return (
    <Container>
      <StyledListHead>
        <Heading as="h3" fontSize="var(--text-2xl)">
          {head}
        </Heading>
        <Text fontSize="var(--text-lg)" margin="var(--space-2) 0">
          {p}
        </Text>
      </StyledListHead>
      <StyledRulesList>{children}</StyledRulesList>
    </Container>
  );
}

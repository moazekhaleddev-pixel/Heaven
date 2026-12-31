import styled from "styled-components";
import Text from "../../ui/Text";

const StyledStat = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-6);
  padding: var(--space-8) var(--space-6);
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
`;

const IconCircle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: calc(var(--space-16) + var(--space-6));
  height: calc(var(--space-16) + var(--space-6));
  border-radius: var(--radius-full);
  color: ${({ $iconColor }) => $iconColor || "var(--brand)"};
  background-color: color-mix(
    in srgb,
    ${({ $iconColor }) => $iconColor || "var(--brand)"} 15%,
    transparent
  );

  & svg {
    width: var(--icon-lg);
    height: var(--icon-lg);
  }
`;

const TextGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-1);
  min-width: 0;
`;

const Title = styled.span`
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
`;

export default function Stat({ value, title, icon: Icon, iconColor }) {
  return (
    <StyledStat>
      <IconCircle $iconColor={iconColor}>
        <Icon />
      </IconCircle>
      <TextGroup>
        <Title>
          <Text
            as="span"
            fontSize="var(--text-md)"
            fontWeight="var(--weight-semibold)"
            color="var(--text-secondary)"
          >
            {title}
          </Text>
        </Title>
        <Text
          as="span"
          fontSize="var(--text-3xl)"
          fontWeight="var(--weight-bold)"
          color="var(--text-primary)"
        >
          {value}
        </Text>
      </TextGroup>
    </StyledStat>
  );
}

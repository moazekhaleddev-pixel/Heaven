import styled from "styled-components";
import Heading from "../../ui/Heading";
import { DetailsCard } from "./DetailsCard";
import { Col } from "../../ui/Col";
import { PrimaryText, SecoundaryText } from "./DetailsText";
import Text from "../../ui/Text";
const StyledGuestInfo = styled.div`
  display: flex;
  align-items: flex-start;
`;

const Observations = styled.div`
  background-color: var(--bg-surface-2);
  padding: var(--space-4) var(--space-5);
  border: var(--border);
  border-radius: var(--radius-sm);
  font-size: var(--text-lg);
`;
const ObservationsCol = styled(Col)`
  flex: 3;
  min-width: 0;
`;
const GuestNumCol = styled(Col)`
  flex: 1;
`;

export default function StayInfo({ stayDetails }) {
  const { observations, guestsNum } = stayDetails;
  return (
    <DetailsCard>
      <Heading as="h3" fontSize="var(--text-xl)" color="var(--text-primary)">
        STAY DETAILS
      </Heading>
      <StyledGuestInfo>
        <GuestNumCol>
          <SecoundaryText>Guests Number</SecoundaryText>
          <PrimaryText>{guestsNum} guests</PrimaryText>
        </GuestNumCol>
        <ObservationsCol>
          <PrimaryText> Observations</PrimaryText>
          <Observations>
            <Text color="var(--text-primary)">
              {observations
                ? observations
                : "There is no observations for this booking"}
            </Text>
          </Observations>
        </ObservationsCol>
      </StyledGuestInfo>
    </DetailsCard>
  );
}

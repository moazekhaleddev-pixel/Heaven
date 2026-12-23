import Heading from "../../ui/Heading";
import { DetailsCard } from "./DetailsCard";
import styled from "styled-components";
import { Col } from "../../ui/Col";
import { Row } from "../../ui/Row";
import { PrimaryText, SecoundaryText } from "./DetailsText";
const StyledCuestInfo = styled.div`
  display: flex;
  flex-wrap: wrap;
  & > div {
    flex: 1;
  }
  @media (max-width: 550px) {
    flex-direction: column;
    gap: 5px;
  }
`;

const StyledCol = styled(Col)`
  gap: 5px;
`;

const Icon = styled.div`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-surface-2);
  border-radius: var(--radius-full);
  font-size: var(--text-xl);
  text-transform: uppercase;
  flex-grow: 0;
  flex-shrink: 0;
`;
export default function GuestInfo({ guestDetails }) {
  const { name, nationalId, nationality, countryFlag, email } =
    guestDetails || {};
  return (
    <DetailsCard>
      <Heading as="h3" fontSize="var(--text-xl)" color="var(--text-primary)">
        Guest info
      </Heading>
      <StyledCuestInfo>
        <StyledCol>
          <Row>
            <Icon>{name?.slice(0, 2)}</Icon>
            <Col>
              <SecoundaryText as="span">Primary Guest</SecoundaryText>
              <PrimaryText as="span">{name}</PrimaryText>
            </Col>
          </Row>
          <Col>
            <SecoundaryText as="span">Email</SecoundaryText>
            <PrimaryText as="span">{email}</PrimaryText>
          </Col>
        </StyledCol>
        <StyledCol>
          <Col>
            <SecoundaryText as="span">National ID</SecoundaryText>
            <PrimaryText as="span">{nationalId}</PrimaryText>
          </Col>
          <Col>
            <SecoundaryText as="span">Nationality</SecoundaryText>
            <PrimaryText
              as="span"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-2)",
              }}
            >
              {countryFlag && <img src={countryFlag} width={20} height={15} />}{" "}
              {nationality}
            </PrimaryText>
          </Col>
        </StyledCol>
      </StyledCuestInfo>
    </DetailsCard>
  );
}

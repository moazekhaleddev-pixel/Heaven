import { House } from "lucide-react";
import styled from "styled-components";
import Text from "../../ui/Text";
import { differenceInDays, format, parseISO, startOfToday } from "date-fns";
import Heading from "../../ui/Heading";
import { DetailsCard } from "./DetailsCard";
import { Col } from "../../ui/Col";
import { Row } from "../../ui/Row";
import { PrimaryText, SecoundaryText } from "./DetailsText";
const StyledCabinsAnddates = styled(DetailsCard)`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  position: relative;
`;

const CabinAndDatesInfo = styled.div`
  display: flex;
  align-items: start;
  gap: var(--space-8);
  @media (max-width: 650px) {
    flex-wrap: wrap;
  }
`;

const CabinIcon = styled.span`
  display: inline-block;
  padding: 10px;
  background-color: var(--bg-surface-2);
  border-radius: var(--radius-lg);
  flex-grow: 0;
`;

const NightsPadge = styled.span`
  position: absolute;
  top: 5px;
  right: 10px;
  background-color: var(--green-700);
  padding: 3px 10px;
  color: #e8f0ea;
  border-radius: var(--radius-full);
  border: var(--border);
  font-size: var(--text-lg);
`;
export default function CabinAndDates({ details }) {
  const {
    cabinNeme,
    start_date: startDate,
    end_date: endDate,
    nights_num: nightsNum,
  } = details;
  const startsIn = differenceInDays(parseISO(startDate), startOfToday());
  return (
    <StyledCabinsAnddates>
      <Heading as="h3" fontSize="var(--text-xl)" color="var(--text-primary)">
        CABIN & DATES
      </Heading>
      <CabinAndDatesInfo>
        <CabinIcon>
          <House strokeWidth={1.25} />
        </CabinIcon>
        <Col>
          <SecoundaryText
            as="span"
            color="var(--text-secondary)"
            fontSize="var(--text-lg)"
          >
            Cabin
          </SecoundaryText>
          <PrimaryText
            as="span"
            fontSize="var(--text-xl)"
            color="var(--text-primary)"
            style={{ fontWeight: "bold" }}
          >
            Cabin {cabinNeme}
          </PrimaryText>
          <Text
            as="span"
            fontSize="var(--text-xl)"
            color="var(--brand)"
            style={{ fontWeight: "bold" }}
          >
            {startsIn > 0 && `Starts in ${startsIn} days`}
            {startsIn < 0 && `Started in ${-startsIn} days ago`}
            {startsIn === 0 && `Starts today`}
          </Text>
        </Col>
        <Row>
          <Col>
            <SecoundaryText
              as="span"
              color="var(--text-secondary)"
              fontSize="var(--text-lg)"
            >
              Check in
            </SecoundaryText>
            <PrimaryText
              as="span"
              fontSize="var(--text-xl)"
              color="var(--text-primary)"
              style={{ fontWeight: "bold" }}
            >
              {format(new Date(startDate), "MMM dd yyyy")}
            </PrimaryText>
          </Col>
          <Col>
            <SecoundaryText
              as="span"
              color="var(--text-secondary)"
              fontSize="var(--text-lg)"
            >
              Check out
            </SecoundaryText>
            <PrimaryText
              as="span"
              fontSize="var(--text-xl)"
              color="var(--text-primary)"
              style={{ fontWeight: "bold" }}
            >
              {format(new Date(endDate), "MMM dd yyyy")}
            </PrimaryText>
          </Col>
        </Row>
        <NightsPadge>{nightsNum} nights</NightsPadge>
      </CabinAndDatesInfo>
    </StyledCabinsAnddates>
  );
}

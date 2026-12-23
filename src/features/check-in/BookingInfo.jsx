import styled from "styled-components";
import { Row } from "../../ui/Row";
import { Col } from "../../ui/Col";
import { PrimaryText, SecoundaryText } from "../booking/DetailsText";
import { BookingStatus } from "../../ui/BookingStatus";
import { Calendar, CreditCard, House } from "lucide-react";
import { format } from "date-fns";
import { formatCurrency } from "../../utils/helpers";
import Text from "../../ui/Text";
const StyledBookingInfo = styled.div`
  background-color: var(--bg-surface);
  border-radius: var(--radius-md);
  border: var(--border);
  overflow: hidden;
`;
const StyledBookingInfoHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: var(--bg-surface-2);
  padding: var(--space-4) var(--space-6);
  border-top-right-radius: var(--radius-md);
  border-bottom: var(--border);
  @media (max-width: 700px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;
const Icon = styled.div`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--brand-soft);
  border-radius: var(--radius-full);
  font-size: var(--text-xl);
  color: var(--brand);
  text-transform: uppercase;
  flex-grow: 0;
  flex-shrink: 0;
`;
const Details = styled.div`
  display: flex;
  flex-wrap: wrap;
  & > div {
    flex: 1;
    display: flex;
    align-items: center;
    padding: var(--space-4) var(--space-6);
  }
  & > div:not(:last-child) {
    border-right: var(--border);
  }
  @media (max-width: 700px) {
    flex-direction: column;
    & > div:not(:last-child) {
      border-right: none;
      border-bottom: var(--border);
    }
  }
`;
export default function BookingInfo({ bookingInfo }) {
  const {
    guestname,
    email,
    cabinName,
    startDate,
    endDate,
    nightsNum,
    guestsNum,
    totalAmount,
    status,
  } = bookingInfo;
  return (
    <StyledBookingInfo>
      <StyledBookingInfoHeader>
        <Row>
          <Icon>{guestname.slice(0, 2)}</Icon>
          <Col>
            <PrimaryText>{guestname}</PrimaryText>
            <SecoundaryText>{email}</SecoundaryText>
          </Col>
        </Row>
        <BookingStatus $status={status}>{status}</BookingStatus>
      </StyledBookingInfoHeader>
      <Details>
        <Row>
          <House color="var(--brand)" size={15} />
          <Col>
            <SecoundaryText>Cabin</SecoundaryText>
            <PrimaryText>Cabin {cabinName}</PrimaryText>
          </Col>
        </Row>
        <Row>
          <Calendar color="var(--brand)" size={15} />
          <Col>
            <SecoundaryText>Stay</SecoundaryText>
            <PrimaryText>
              {format(new Date(startDate), "MMM dd yyyy")} →
            </PrimaryText>
            <PrimaryText>
              {format(new Date(endDate), "MMM dd yyyy")}
            </PrimaryText>
            <SecoundaryText>
              {nightsNum} nights · {guestsNum} guests
            </SecoundaryText>
          </Col>
        </Row>
        <Row>
          <CreditCard color="var(--brand)" size={15} />
          <Col>
            <SecoundaryText>Total Amount</SecoundaryText>
            <Text color="var(--brand)" fontSize="var(--text-3xl)">
              {formatCurrency(totalAmount)}
            </Text>
            <SecoundaryText>Cabin & extras</SecoundaryText>
          </Col>
        </Row>
      </Details>
    </StyledBookingInfo>
  );
}

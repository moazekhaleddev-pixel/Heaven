import CabinAndDates from "./CabinAndDates";
import GuestInfo from "./GuestInfo";
import styled from "styled-components";
import StayInfo from "./StayInfo";
import PaymentDetails from "./PaymentDetails";
const StyledBookingsLeftSide = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
`;
export default function BookingsLeftSide({ booking }) {
  const {
    cabins: { name: cabinNeme },
    guests: {
      email,
      full_name: name,
      national_id: nationalId,
      nationality,
      country_flag: countryFlag,
    },
    ...bookingDetails
  } = booking;
  const {
    start_date,
    end_date,
    nights_num,
    observations,
    guests_num: guestsNum,
    has_breakfast: hasBreakfast,
    is_paid: isPaid,
  } = bookingDetails;
  return (
    <StyledBookingsLeftSide>
      <CabinAndDates
        details={{
          cabinNeme,
          start_date,
          end_date,
          nights_num,
        }}
      />
      <GuestInfo
        guestDetails={{
          name,
          email,
          nationalId,
          nationality,
          countryFlag,
        }}
      />
      <StayInfo stayDetails={{ guestsNum, observations }} />
      <PaymentDetails
        paymentDetails={{
          hasBreakfast,
          isPaid,
        }}
      />
    </StyledBookingsLeftSide>
  );
}

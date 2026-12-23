import { useParams } from "react-router-dom";
import { useGetBooking } from "../../hooks/useGetBooking";
import { BookingStatus } from "../../ui/BookingStatus";
import BookingsLeftSide from "./BookingsLeftSide";
import styled from "styled-components";
import BookingDetailsSkeleton from "./BookingDetailsSkeleton";
import Heading from "../../ui/Heading";
import ErrorState from "../../ui/ErrorState";
import BookindsRightSide from "./BookindsRightSide";
import PageHeader from "../../ui/PageHeader";
import Text from "../../ui/Text";
const StyledBookingsDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 350px;
  grid-template-rows: auto 1fr;
  align-items: start;
  height: 100vh;
  gap: 10px;
  margin-top: 20px;
  @media (max-width: 950px) {
    display: flex;
    flex-direction: column;
    align-items: normal;
  }
`;
export default function BookingsDetails() {
  const params = useParams();
  const { bookingId } = params;
  const { booking, isLoading, error } = useGetBooking(bookingId);
  if (isLoading) return <BookingDetailsSkeleton />;
  if (error)
    return (
      <ErrorState message={`Faild to get booking #${bookingId} details`} />
    );
  const invoiceDetails = {
    cabinPrice: booking.cabin_price,
    extraPrice: booking.extras_price,
    totalPrice: booking.total_price,
    hasBreakFast: booking.has_breakfast,
    cabinName: booking.cabins.name,
    nightsNum: booking.nights_num,
    guestsNum: booking.guests_num,
  };
  return (
    <>
      <Heading
        as="h1"
        fontSize="var(--text-4xl)"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
        }}
      >
        Booking #{bookingId}
        <BookingStatus $status={booking.status}>{booking.status}</BookingStatus>
      </Heading>
      <PageHeader>
        <Text fontSize="var(--text-xl)">
          See details and check in out bookings
        </Text>
      </PageHeader>
      <StyledBookingsDetails>
        <BookingsLeftSide booking={booking} />
        <BookindsRightSide
          invoiceDetails={invoiceDetails}
          status={booking.status}
          id={booking.id}
        />
      </StyledBookingsDetails>
    </>
  );
}

import { useParams } from "react-router-dom";
import Heading from "../../ui/Heading";
import styled from "styled-components";
import { useGetBooking } from "../../hooks/useGetBooking";
import BookingInfo from "./BookingInfo";
import CheckinSkeleton from "./CheckinSkeleton";
import ErrorState from "../../ui/ErrorState";
import CheckBoxCard from "./CheckBoxCard";
import { BanknoteCheck, Coffee } from "lucide-react";
import { PrimaryText, SecoundaryText } from "../booking/DetailsText";
import { useState } from "react";
import { useSettings } from "../../hooks/useSettings";
import { formatCurrency } from "../../utils/helpers";
import CheckInBtn from "./CheckInBtn";
import PageHeader from "../../ui/PageHeader";
import Text from "../../ui/Text";
const StyledCheckInBookings = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 20px auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;
const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;
export default function CheckInBooking() {
  const [breakfastAdded, setBreakfastAdded] = useState(false);
  const [paymentConfermed, setPaymentConfermed] = useState(false);
  const params = useParams();
  const { bookingId } = params;
  const {
    booking,
    isLoading: isLoadingBooking,
    error: bookingError,
  } = useGetBooking(bookingId);
  const {
    settings: breakFastPrice,
    isLoading: isLoadingSettings,
    error: settingsError,
  } = useSettings({
    select: (data) => {
      return data.breakfast_price;
    },
  });
  const { guests, cabins, ...bookingDetails } = booking || {};
  const { full_name: guestname, email } = guests || {};
  const { name: cabinName } = cabins || {};
  const {
    start_date: startDate,
    end_date: endDate,
    nights_num: nightsNum,
    guests_num: guestsNum,
    total_price: totalAmount,
    has_breakfast: hasBreakfast,
    is_paid: isPaid,
    status,
    cabin_price: cabinPrice,
  } = bookingDetails || {};
  const optionalBreakfastPrice = guestsNum * nightsNum * breakFastPrice;
  const finalPrice = hasBreakfast
    ? totalAmount
    : breakfastAdded
      ? cabinPrice + optionalBreakfastPrice
      : cabinPrice;
  const bookingInfo = {
    guestname,
    email,
    cabinName,
    startDate,
    endDate,
    nightsNum,
    guestsNum,
    totalAmount: finalPrice,
    status,
  };
  let needsPayment = !isPaid || breakfastAdded;
  if (isLoadingBooking || isLoadingSettings) return <CheckinSkeleton />;
  if (bookingError || settingsError)
    return <ErrorState message="Something went wrong try again" />;
  if (status !== "unconfirmed")
    return (
      <ErrorState message="This booking has already been checked in or is not eligible for check-in" />
    );

  return (
    <>
      <Heading as="h1" fontSize="var(--text-4xl)">
        Check in booking 
      </Heading>
      <PageHeader>
        <Text fontSize="var(--text-xl)">
          Check in bookings #{bookingId} and add optional breakfast 
        </Text>
      </PageHeader>
      <StyledCheckInBookings key={bookingId}>
        <BookingInfo bookingInfo={bookingInfo} />
        <FormContainer>
          <CheckBoxCard
            checked={breakfastAdded || hasBreakfast}
            id="breakfast"
            icon={<Coffee />}
            padge="added"
            disabled={hasBreakfast}
            onChange={() => {
              if (hasBreakfast) return;
              setBreakfastAdded((b) => !b);
              setPaymentConfermed(false);
            }}
          >
            <PrimaryText>
              Add breakfast for {formatCurrency(optionalBreakfastPrice)}
            </PrimaryText>
            <SecoundaryText>
              {guestsNum} guests × {nightsNum} nights ×{" "}
              {formatCurrency(breakFastPrice)}
            </SecoundaryText>
          </CheckBoxCard>
          <CheckBoxCard
            checked={paymentConfermed || !needsPayment}
            id="paymentConfermation"
            icon={<BanknoteCheck />}
            padge="confirmed"
            disabled={!needsPayment}
            onChange={() => {
              if (!needsPayment) return;
              setPaymentConfermed((c) => !c);
            }}
          >
            <PrimaryText>Confirm payment</PrimaryText>
            <SecoundaryText>
              I confirm that {guestname} has paid the total amount of{" "}
              {formatCurrency(finalPrice)}
            </SecoundaryText>
          </CheckBoxCard>
        </FormContainer>
        <CheckInBtn
          breakfastAdded={breakfastAdded}
          finalPrice={finalPrice}
          needsPayment={needsPayment}
          optionalBreakfast={optionalBreakfastPrice}
          paymentConfirmed={paymentConfermed}
        />
      </StyledCheckInBookings>
    </>
  );
}

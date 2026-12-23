import styled from "styled-components";
import Btn from "../../ui/Btn";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowDownNarrowWide, Check, Info } from "lucide-react";
import { SecoundaryText } from "../booking/DetailsText";
import { useCheckIn } from "../../hooks/useCheckIn";
const StyledcheckInBtn = styled.div`
  display: flex;
  gap: var(--space-3);
  align-items: center;
  justify-content: flex-end;
  @media (max-width: 720px) {
    flex-direction: column;
    justify-content: baseline;
    & > button {
      width: 100%;
    }
    & {
      flex-direction: column-reverse;
    }
  }
`;
const StyledSecondaryText = styled(SecoundaryText)`
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;
export default function CheckInBtn({
  needsPayment,
  paymentConfirmed,
  breakfastAdded,
  finalPrice,
  optionalBreakfast,
}) {
  const params = useParams();
  const { bookingId } = params;
  const canCheckIn = paymentConfirmed || !needsPayment;
  const { mutate, isLoading } = useCheckIn();
  const navigate = useNavigate();
  function handleCheckIn() {
    if (!canCheckIn) return;
    if (isLoading) return;
    const newBooking = {
      status: "checked-in",
      is_paid: true,
      ...(breakfastAdded && {
        has_breakfast: true,
        extras_price: optionalBreakfast,
        total_price: finalPrice,
      }),
    };
    mutate(
      { id: bookingId, newBooking },
      {
        onSuccess: () => {
          navigate(`/bookings/${bookingId}`, { replace: true });
        },
      },
    );
  }
  return (
    <StyledcheckInBtn>
      {canCheckIn ? (
        <StyledSecondaryText>
          <Check size={15} /> Ready to check in.
        </StyledSecondaryText>
      ) : (
        <StyledSecondaryText>
          <Info size={15} /> Confirm the payment to enable check-in.
        </StyledSecondaryText>
      )}
      <Btn
        variant="primary"
        disabled={!canCheckIn || isLoading}
        onClick={handleCheckIn}
      >
        <ArrowDownNarrowWide size={20} /> Check in booking #{bookingId}
      </Btn>
    </StyledcheckInBtn>
  );
}

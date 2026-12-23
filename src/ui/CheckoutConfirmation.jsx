import { ArrowUpWideNarrow } from "lucide-react";
import { useCheckOut } from "../hooks/useCheckOut";
import Btn from "./Btn";
import SpinnerMini from "./SpinnerMini";
import { StyledFormbtns } from "./StyledFormBtns";

export default function CheckoutConfirmation({
  bookingId,
  onCloseModal,
  children,
}) {
  const { mutate, isLoading } = useCheckOut();

  function handleCheckOut() {
    if (isLoading) return;
    mutate(
      { id: bookingId, newBooking: { status: "checked-out" } },
      {
        onSuccess: () => onCloseModal(),
      },
    );
  }

  return (
    <>
      {children}
      <StyledFormbtns>
        <Btn
          withBorder={true}
          variant="secondary"
          disabled={isLoading}
          onClick={() => {
            if (isLoading) return;
            onCloseModal();
          }}
        >
          Cancel
        </Btn>
        <Btn
          variant="primary"
          disabled={isLoading}
          onClick={handleCheckOut}
        >
          {isLoading ? <SpinnerMini /> : <>
          <ArrowUpWideNarrow size={13} />
          Check out
          </>}
        </Btn>
      </StyledFormbtns>
    </>
  );
}

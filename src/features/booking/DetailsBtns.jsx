import { useNavigate } from "react-router-dom";
import Btn from "../../ui/Btn";
import styled from "styled-components";
import Modal from "../../ui/Modal";
import CheckoutConfirmation from "../../ui/CheckoutConfirmation";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import DeleteBooking from "../bookings/DeleteBooking";
import {
  ArrowDownNarrowWide,
  ArrowUpWideNarrow,
  ChevronsLeft,
  Trash,
} from "lucide-react";
const StyledDetailsBtns = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;
export default function DetailsBtns({ id, status }) {
  const navigate = useNavigate();
  return (
    <StyledDetailsBtns>
      <Modal>
        <Modal.Open opens="delete">
          <Btn variant="danger"><Trash size={15}/> Delete</Btn>
        </Modal.Open>
        <Modal.Window name="delete">
          <DeleteBooking
            handleAfterDelete={() => navigate(-1)}
            bookingId={id}
          />
        </Modal.Window>
      </Modal>
      <Btn onClick={() => navigate(-1)}>
        <ChevronsLeft size={20} /> Back
      </Btn>
      {status === "unconfirmed" && (
        <Btn
          onClick={() => navigate(`/bookings/checkin/${id}`)}
          variant="primary"
        >
          <ArrowDownNarrowWide size={20} /> Check in
        </Btn>
      )}
      {status === "checked-in" && (
        <Modal>
          <Modal.Open opens="checkout">
            <Btn variant="primary">
              <ArrowUpWideNarrow size={20} /> Check out
            </Btn>
          </Modal.Open>
          <Modal.Window name="checkout">
            <CheckoutConfirmation bookingId={id}>
              <Heading as="h2">Check out this Booking?</Heading>
              <Text
                fontSize="var(--text-lg)"
                style={{ marginBottom: "var(--space-3)" }}
              >
                Booking #{id} will be checked out.
              </Text>
            </CheckoutConfirmation>
          </Modal.Window>
        </Modal>
      )}
    </StyledDetailsBtns>
  );
}

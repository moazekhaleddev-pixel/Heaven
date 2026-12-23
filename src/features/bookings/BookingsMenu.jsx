import {
  ArrowDownNarrowWide,
  ArrowUpWideNarrow,
  Info,
  Trash,
} from "lucide-react";
import Menu from "../../ui/Menu";
import Menus from "../../ui/Menus";
import Modal from "../../ui/Modal";
import StyledMenuBtn from "../../ui/StyledMenuBtn";
import Btn from "../../ui/Btn";
import CheckoutConfirmation from "../../ui/CheckoutConfirmation";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import DeleteBooking from "./DeleteBooking";
import { useNavigate } from "react-router-dom";

export default function BookingsMenu({ id, status }) {
  const navigate = useNavigate();
  return (
    <>
      <Menus.Toggle id={id}>
        <StyledMenuBtn />
      </Menus.Toggle>
      <Modal>
        <Menus.Menu id={id}>
          <Menu>
            {status === "unconfirmed" && (
              <Menus.Button onClick={() => navigate(`/bookings/checkin/${id}`)}>
                <Btn
                  variant="secoundary"
                  bgColor="var(--bg-surface)"
                  withBorder={false}
                  bgHover="var(--bg-surface-2)"
                  width="100%"
                  align="flex-start"
                >
                  <ArrowDownNarrowWide size={13} /> Check in
                </Btn>
              </Menus.Button>
            )}
            {status === "checked-in" && (
              <Modal.Open opens="checkout">
                <Menus.Button>
                  <Btn
                    variant="secondary"
                    bgColor="var(--bg-surface)"
                    withBorder={false}
                    bgHover="var(--bg-surface-2)"
                    width="100%"
                    align="flex-start"
                  >
                    <ArrowUpWideNarrow size={13} /> Check out
                  </Btn>
                </Menus.Button>
              </Modal.Open>
            )}
            <Menus.Button onClick={() => navigate(`/bookings/${id}`)}>
              <Btn
                variant="secoundary"
                bgColor="var(--bg-surface)"
                withBorder={false}
                bgHover="var(--bg-surface-2)"
                width="100%"
                align="flex-start"
              >
                <Info size={13} /> See Details
              </Btn>
            </Menus.Button>
            <Modal.Open opens="delete">
              <Menus.Button>
                <Btn
                  align="flex-start"
                  variant="secoundary"
                  bgColor="var(--bg-surface)"
                  withBorder={false}
                  bgHover="var(--danger-soft)"
                  width="100%"
                  color="var(--danger)"
                >
                  <Trash size={13} /> Delete
                </Btn>
              </Menus.Button>
            </Modal.Open>
          </Menu>
        </Menus.Menu>
        <Modal.Window name="delete">
          <DeleteBooking bookingId={id} />
        </Modal.Window>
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
    </>
  );
}

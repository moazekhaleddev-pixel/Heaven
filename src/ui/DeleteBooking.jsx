import { useDeleteBooking } from "../hooks/useDeleteBooking";
import DeletionConfermation from "./DeletionConfermation";
import Heading from "./Heading";
import Text from "./Text";

export default function DeleteBooking({
  bookingId,
  onCloseModal,
  handleAfterDelete,
}) {
  const { isLoading, deleteBooking } = useDeleteBooking();
  function handleDeleteBooking() {
    if (isLoading) return;
    deleteBooking(bookingId, {
      onSuccess: () => {
        onCloseModal();
        handleAfterDelete?.();
      },
    });
  }
  return (
    <DeletionConfermation
      handleDelete={handleDeleteBooking}
      isLoading={isLoading}
      onCloseModal={onCloseModal}
    >
      <Heading as="h2">Delete this Booking?</Heading>
      <Text
        fontSize="var(--text-lg)"
        margin="0 0 var(--space-3)"
      >
        #{bookingId} will be removed from your bookings. This can’t be undone.
      </Text>
    </DeletionConfermation>
  );
}

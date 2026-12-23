import { useDeleteBooking } from "../../hooks/useDeleteBooking";
import DeletionConfermation from "../../ui/DeletionConfermation";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";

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
        style={{ marginBottom: "var(--space-3)" }}
      >
        #{bookingId} will be removed from your bookings. This can’t be undone.
      </Text>
    </DeletionConfermation>
  );
}

import DeletionConfermation from "../../ui/DeletionConfermation";
import { useDeleteCabin } from "../../hooks/useDeleteCabin";
import { useCabins } from "../../hooks/useCabins";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";

export default function CabinConfirmation({ cabinId, onCloseModal }) {
  const { isLoading, handleDeleteCabin } = useDeleteCabin();
  const { cabinName } = useCabins({
    select: (data) => data.find((id) => id === cabinId)?.name,
  });
  return (
    <DeletionConfermation
      handleDelete={() => handleDeleteCabin(cabinId)}
      isLoading={isLoading}
      onCloseModal={onCloseModal}
    >
      <Heading as="h2">Delete this cabin?</Heading>
      <Text
        fontSize="var(--text-lg)"
        style={{ marginBottom: "var(--space-3)" }}
      >
        {cabinName} will be removed from your cabins. This can’t be undone.
      </Text>
    </DeletionConfermation>
  );
}

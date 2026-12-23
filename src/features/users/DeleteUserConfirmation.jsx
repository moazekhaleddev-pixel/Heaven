import styled from "styled-components";
import { useDeleteUser } from "../../hooks/useDeleteUser";
import DeletionConfermation from "../../ui/DeletionConfermation";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";

const ConfirmationText = styled(Text)`
  margin-bottom: var(--space-3);
`;

export default function DeleteUserConfirmation({ user, onCloseModal }) {
  const { deleteUser, isLoading } = useDeleteUser();

  function handleDelete() {
    if (isLoading) return;
    deleteUser(user.id, {
      onSuccess: () => onCloseModal(),
    });
  }

  return (
    <DeletionConfermation
      handleDelete={handleDelete}
      isLoading={isLoading}
      onCloseModal={onCloseModal}
    >
      <Heading as="h2">Delete this user?</Heading>
      <ConfirmationText fontSize="var(--text-lg)">
        {user.fullName} ({user.email}) will lose access to the dashboard. This
        can’t be undone.
      </ConfirmationText>
    </DeletionConfermation>
  );
}

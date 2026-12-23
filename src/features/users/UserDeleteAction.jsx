import { Trash } from "lucide-react";
import Btn from "../../ui/Btn";
import Modal from "../../ui/Modal";
import DeleteUserConfirmation from "./DeleteUserConfirmation";
import styled from "styled-components";

const DeleteButton = styled(Btn)`
  & svg {
    display: block;
    flex: 0 0 1.6rem;
    width: 1.6rem;
    height: 1.6rem;
  }
`;

export default function UserDeleteAction({ user, disabled }) {
  const modalName = `delete-user-${user.id}`;

  return (
    <Modal>
      <Modal.Open opens={modalName}>
        <DeleteButton
          variant="danger"
          disabled={disabled}
          aria-label={`Delete ${user.fullName || "user"}`}
          title={disabled ? "Admin accounts cannot be deleted" : "Delete user"}
          padding={"var(--space-3)"}
          width={"4.8rem"}
        >
          <Trash size={16} aria-hidden="true" />
        </DeleteButton>
      </Modal.Open>
      <Modal.Window name={modalName}>
        <DeleteUserConfirmation user={user} />
      </Modal.Window>
    </Modal>
  );
}

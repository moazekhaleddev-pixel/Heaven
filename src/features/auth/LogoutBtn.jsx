import { LogOut } from "lucide-react";
import Btn from "../../ui/Btn";
import Modal from "../../ui/Modal";
import LogoutConfirmation from "./LogoutConfirmation";

export default function LogoutBtn() {
  return (
    <Modal>
      <Modal.Open opens="logout">
        <Btn type="button" variant="danger" padding="var(--space-3) var(--space-3)"  rad="var(--radius-md)">
          <LogOut size={15} />
        </Btn>
      </Modal.Open>
      <Modal.Window name="logout">
        <LogoutConfirmation />
      </Modal.Window>
    </Modal>
  );
}

import { Plus } from "lucide-react";
import Modal from "../../ui/Modal";
import Btn from "../../ui/Btn";
import Form from "./Form";

export default function AddCabin() {
  return (
    <Modal>
      <Modal.Open opens="add">
        <Btn variant="primary">
          <Plus size={15} /> Add Cabin
        </Btn>
      </Modal.Open>
      <Modal.Window name="add">
        <Form type="add" />
      </Modal.Window>
    </Modal>
  );
}

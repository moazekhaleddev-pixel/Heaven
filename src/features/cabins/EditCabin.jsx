import { Pen } from "lucide-react";
import Modal from "../../ui/Modal";
import Form from "./Form";
import Btn from "../../ui/Btn";

export default function EditCabin({ cabinId }) {
  return (
    <Modal>
      <Modal.Open opens={`edit-${cabinId}`}>
        <Btn
          variant="secondary"
          withBorder={false}
          width="100%"
          height="var(--control-height-sm)"
          padding="0"
          fontSize="var(--text-md)"
          gap="var(--space-2)"
          bgColor="transparent"
        >
          <Pen size={13} /> Edit
        </Btn>
      </Modal.Open>
      <Modal.Window name={`edit-${cabinId}`}>
        <Form type="edit" cabinId={cabinId} />
      </Modal.Window>
    </Modal>
  );
}

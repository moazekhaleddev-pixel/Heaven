import {  Pen } from "lucide-react";
import Heading from "../ui/Heading";
import Text from "../ui/Text";
import Btn from "../ui/Btn";
import PageHeader from "../ui/PageHeader";
import SettingsNullMsg from "../features/Settings/SettingsNullMsg";
import SettingsMainContent from "../features/Settings/SettingsMainContent";
import Modal from "../ui/Modal";
import UpdateSettingsForm from "../features/Settings/UpdateSettingsForm";

export default function Settings() {
  return (
    <>
      <Heading as="h1" fontSize="var(--text-4xl)">
        Heaven settings
      </Heading>
      <SettingsNullMsg />
      <PageHeader>
        <Text fontSize="var(--text-xl)">
          Rules that apply to every new booking.
        </Text>
        <Modal>
          <Modal.Open opens="editSettings">
            <Btn variant="primary">
              <Pen size={15} /> Update settings
            </Btn>
          </Modal.Open>
          <Modal.Window name="editSettings">
            <UpdateSettingsForm />
          </Modal.Window>
        </Modal>
      </PageHeader>
      <SettingsMainContent />
    </>
  );
}

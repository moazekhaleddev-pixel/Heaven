// import styled from "styled-components";
// import DeletionConfermation from "../features/cabins/DeletionConfermation";
// import Form from "../features/cabins/Form";
// import Modal from "./Modal-v1";
// import UpdateSettingsForm from "../features/Settings/UpdateSettingsForm";

// const StyledOverlay = styled.div`
//   position: fixed;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100vh;
//   background-color: var(--bg-overlay);
//   backdrop-filter: blur(4px);
//   z-index: var(--z-modal);
//   display: flex;
//   align-items: center;
//   justify-content: center;
// `;

// export default function ModalOverlay({ type }) {
//   if (!type) return null;
//   return (
//     <StyledOverlay>
//       <Modal>
//         {type === "delete" && <DeletionConfermation />}
//         {type === "edit" && <Form type="edit" />}
//         {type === "add" && <Form type="add" />}
//         {type === "EditSettings" && <UpdateSettingsForm />}
//       </Modal>
//     </StyledOverlay>
//   );
// }

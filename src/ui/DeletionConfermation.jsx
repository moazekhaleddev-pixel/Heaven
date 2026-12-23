import { Trash } from "lucide-react";
import Btn from "./Btn";
import SpinnerMini from "./SpinnerMini";
import { StyledFormbtns } from "./StyledFormBtns";

export default function DeletionConfermation({
  onCloseModal,
  isLoading,
  handleDelete,
  children,
}) {
  return (
    <>
      {children}
      <StyledFormbtns>
        <Btn
          withBorder={true}
          variant="secondary"
          disabled={isLoading}
          onClick={() => {
            if (isLoading) return;
            onCloseModal();
          }}
        >
          Cancel
        </Btn>
        <Btn
          variant="danger"
          disabled={isLoading}
          onClick={() => {
            handleDelete();
          }}
        >
          {isLoading ? (
            <SpinnerMini />
          ) : (
            <>
              <Trash size={15} /> Delete
            </>
          )}
        </Btn>
      </StyledFormbtns>
    </>
  );
}

import { X } from "lucide-react";
import { StyledOverlay } from "./ModalOverlay";
import {
  cloneElement,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { StyledWindow } from "./StyledWindow";
import Btn from "./Btn";
import { useIsMutating } from "@tanstack/react-query";
import { createPortal } from "react-dom";
import { useOutsideClick } from "../hooks/useOutsideClick";

const ModalContext = createContext();

export default function Modal({ children }) {
  const [openName, setOpenName] = useState("");
  const open = (name) => setOpenName(name);
  const close = useCallback(() => setOpenName(""), [setOpenName]);
  return (
    <ModalContext.Provider value={{ openName, open, close }}>
      {children}
    </ModalContext.Provider>
  );
}

function Open({ children, opens }) {
  const { open } = useContext(ModalContext);
  return cloneElement(children, { onClick: () => open(opens) });
}

function Window({ children, name }) {
  const isSubmitingForm = useIsMutating();
  const { openName, close } = useContext(ModalContext);
  const { containerRef: windowRef } = useOutsideClick(close);

  if (openName !== name) return null;
  return createPortal(
    <StyledOverlay>
      <StyledWindow ref={windowRef}>
        {cloneElement(children, { onCloseModal: close })}
        <Btn
          variant="secondary"
          withBorder={false}
          bgColor="transparent"
          padding="var(--space-1)"
          width="auto"
          height="auto"
          style={{ position: "absolute", top: "10px", right: "5px" }}
          onClick={() => {
            if (isSubmitingForm) return;
            close();
          }}
        >
          <X size={15} />
        </Btn>
      </StyledWindow>
    </StyledOverlay>,
    document.body,
  );
}

Modal.Open = Open;
Modal.Window = Window;

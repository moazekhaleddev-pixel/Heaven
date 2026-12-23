import styled from "styled-components";
import MainNav from "./MainNav";
import { useCallback, useState } from "react";
import { ToggleLeft, ToggleRight } from "lucide-react";
import { useOutsideClick } from "../hooks/useOutsideClick";
import Btn from "./Btn";

const StyledSidebar = styled.aside`
  background-color: var(--bg-surface);
  border-right: var(--border);
  width: 4.9rem;
  transition: all 0.3s;
  position: relative;
  z-index: var(--z-nav);
  overflow: hidden;
  width: ${({ $isOpen = "false" }) => ($isOpen ? "20rem" : "4.9rem")};
`;

export default function SideBar() {
  const [isOpen, setIsOpen] = useState(false);
  const onOutSideClick = useCallback(() => setIsOpen(false), [setIsOpen]);
  const { containerRef: sideBarRef } = useOutsideClick(onOutSideClick);

  return (
    <StyledSidebar $isOpen={isOpen} ref={sideBarRef}>
      <Btn
        variant="secondary"
        withBorder={false}
        bgColor="transparent"
        bgHover="transparent"
        color="var(--brand)"
        width="100%"
        padding="var(--space-2)"
        margin="1rem 0 0 0"
        justifyContent={isOpen ? "flex-end" : "center"}
        onClick={() => setIsOpen((i) => !i)}
      >
        {isOpen ? (
          <ToggleRight strokeWidth={1.25} />
        ) : (
          <ToggleLeft strokeWidth={1.25} />
        )}
      </Btn>
      {/* <Uploader /> */}
      <MainNav />
    </StyledSidebar>
  );
}

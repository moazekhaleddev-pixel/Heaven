import { forwardRef } from "react";
import styled from "styled-components";

const StyledMenu = styled.div`
  position: fixed;
  width: 200px;
  border: var(--border);
  background-color: var(--bg-surface);
  border-radius: var(--radius-md);
  padding: 5px;
  top: ${({ $position }) => $position?.y - 10}px;
  left: ${({ $position }) => $position?.x + 10 }px;
  transform: translateX(-100%);
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const Menu = forwardRef(({ children, position }, ref) => {
  return (
    <StyledMenu ref={ref} $position={position}>
      {children}
    </StyledMenu>
  );
});

Menu.displayName = "Menu";

export default Menu;

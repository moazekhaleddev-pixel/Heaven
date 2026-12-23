import { Outlet } from "react-router-dom";
import styled from "styled-components";

const StyledMain = styled.main`
  padding: var(--space-10);
  display: flex;
  flex-direction: column;
  overflow: auto;

  scrollbar-width: thin; 
  scrollbar-color: var(--border-strong, #8d8d8d) transparent;

  
  &::-webkit-scrollbar {
    width: 6px; 
    height: 6px; 
  }

  &::-webkit-scrollbar-track {
    background: transparent; 
    border-radius: var(--radius-full, 9999px);
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--border-strong, #8d8d8d); 
    border-radius: var(--radius-full, 9999px);
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: var(--text-muted, #555); 
  }
`;
export default function Main() {
  return (
    <StyledMain>
      <Outlet />
    </StyledMain>
  );
}

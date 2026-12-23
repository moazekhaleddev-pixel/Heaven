import styled from "styled-components";
import Btn from "./Btn";

export const StyledWindow = styled.div`
  width: 450px;
  position: relative;
  padding: var(--space-8);
  @media (max-width: 500px) {
    width: 90%;
  }
  border: var(--border);
  background-color: var(--bg-surface);
  border-radius: var(--radius-md);
  cursor: auto;
`;

export const StyledIcon = (props) => (
  <Btn
    variant="secondary"
    withBorder={false}
    bgColor="transparent"
    padding="var(--space-1)"
    width="auto"
    height="auto"
    style={{ position: "absolute", top: "10px", right: "5px" }}
    {...props}
  />
);

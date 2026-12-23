import { Link } from "react-router-dom";
import styled from "styled-components";

const StyledLogo = styled(Link)`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  `;
const StyledSpan = styled.div`
  color: var(--brand);
  font-size: var(--text-3xl);
  color: var(--brand);
  & span {
    font-size: var(--text-xl);
    color: var(--text-secondary);
  }
`;

export default function Logo() {

  return (
    <StyledLogo to="dashboard">
      <img src="/logo.png" width="25px" />
      <StyledSpan>Heaven</StyledSpan>
    </StyledLogo>
  );
}

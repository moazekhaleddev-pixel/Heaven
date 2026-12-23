import styled from "styled-components";
import LogoutBtn from "../features/auth/LogoutBtn";
import Btn from "./Btn";
import { User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import UserAvatar from "./UserAvatar";
import ThemeToggle from "./ThemeToggle";
import { useMediaQuery } from "../hooks/useMediaQuery";
const StyledHeaderNav = styled.ul`
  display: flex;
  gap: 1rem;
  align-items: center;
`;
export default function HeaderNav() {
  const navigate = useNavigate();
  const matches = useMediaQuery("(min-width: 600px)");
  return (
    <StyledHeaderNav>
      <li>
        <ThemeToggle />
      </li>
      <li>
        <Btn
          type="button"
          padding="var(--space-3) var(--space-3)"
          rad="var(--radius-md)"
          onClick={() => navigate("/account")}
        >
          <User size={15} />
        </Btn>
      </li>
      <li>
        <LogoutBtn />
      </li>
      <li>
        <UserAvatar showName={matches} />
      </li>
    </StyledHeaderNav>
  );
}

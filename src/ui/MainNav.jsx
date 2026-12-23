import {
  CalendarDays,
  House,
  LayoutDashboard,
  LucideSettings2,
  Users,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { useUser } from "../hooks/useUser";

const StyledNav = styled.nav`
  width: 100%;
  height: 100%;
padding-top: var(--space-4);
`;
const StyledUl = styled.ul`
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  width: 100%;
  height: 100%;
  padding-bottom: 6rem;
`;
const StyledLi = styled.li`
  width: 100%;
  padding-left: var(--space-5);
  &:last-child {
    margin-top: auto;
  }
`;
const StyledNavLink = styled(NavLink)`
  font-size: var(--text-xl);
  display: flex;
  width: 100%;
  gap: var(--space-5);
  align-items: center;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all var(--duration-fast) var(--ease-standard);
  
  & > svg {
    width: var(--icon-lg);
    height: var(--icon-lg);
    flex-shrink: 0;
    stroke: currentColor;
    transition: stroke var(--duration-fast) var(--ease-standard);
  }

  &:hover {
    color: var(--green-400);
  }

  &.active {
    color: var(--green-400);
    font-weight: var(--weight-medium);
  }
`;
export default function MainNav() {
  const { isAdmin } = useUser();

  return (
    <StyledNav>
      <StyledUl>
        <StyledLi>
          <StyledNavLink to="dashboard">
            <NavIcon icon={LayoutDashboard} />
            Dashboard
          </StyledNavLink>
        </StyledLi>
        <StyledLi>
          <StyledNavLink to="bookings">
            <NavIcon icon={CalendarDays} />
            Bookings
          </StyledNavLink>
        </StyledLi>
        <StyledLi>
          <StyledNavLink to="cabins">
            <NavIcon icon={House} />
            Cabins
          </StyledNavLink>
        </StyledLi>
        {isAdmin && (
          <StyledLi>
            <StyledNavLink to="users">
              <NavIcon icon={Users} />
              Users
            </StyledNavLink>
          </StyledLi>
        )}
        <StyledLi>
          <StyledNavLink to="settings">
            <NavIcon icon={LucideSettings2} />
            Settings
          </StyledNavLink>
        </StyledLi>
      </StyledUl>
    </StyledNav>
  );
}

function NavIcon({ icon: Icon }) {
  return <Icon strokeWidth={1.25} />;
}

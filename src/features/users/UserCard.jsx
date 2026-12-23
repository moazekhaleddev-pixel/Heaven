import styled from "styled-components";
import CardList from "../../ui/CardList";
import Text from "../../ui/Text";
import UserDeleteAction from "./UserDeleteAction";

const UserIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-width: 0;
`;

const Initials = styled.span`
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 4rem;
  height: 4rem;
  border-radius: var(--radius-full);
  background-color: var(--brand-soft);
  color: var(--brand);
  font-weight: var(--weight-semibold);
`;

const NameGroup = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-2);
`;

const YouBadge = styled.span`
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-full);
  background-color: var(--brand-soft);
  color: var(--brand);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
`;

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function UserCard({ user, isCurrentUser }) {
  const fullName = user.fullName?.trim() || "No user name";
  const userWithName = { ...user, fullName };

  return (
    <CardList.Card>
      <CardList.Row>
        <UserIdentity>
          <Initials aria-hidden="true">{getInitials(fullName)}</Initials>
          <NameGroup>
            <Text
              as="span"
              color="var(--text-primary)"
              fontWeight="var(--weight-semibold)"
            >
              {fullName}
            </Text>
            {isCurrentUser && <YouBadge>YOU</YouBadge>}
          </NameGroup>
        </UserIdentity>
        <UserDeleteAction
          user={userWithName}
          disabled={user.role === "admin"}
        />
      </CardList.Row>
      <Text as="span">{user.email}</Text>
    </CardList.Card>
  );
}

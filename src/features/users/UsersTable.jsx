import styled from "styled-components";
import Table from "../../ui/Table";
import TableSkeleton from "../../ui/TableSkeleton";
import Text from "../../ui/Text";
import UserDeleteAction from "./UserDeleteAction";

const TableWrap = styled.div`
  width: 100%;
  margin-top: var(--space-4);
`;

const UserName = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3);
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

const Name = styled(Text)`
  color: var(--text-primary);
  font-weight: var(--weight-semibold);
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

export default function UsersTable({
  users = [],
  isLoading = false,
  currentUserId,
}) {
  return (
    <TableWrap>
      <Table grid="2fr 2fr 8rem" minWidth="0">
        <Table.TableHeader>
          <Text fontSize="var(--text-lg)">Full name</Text>
          <Text fontSize="var(--text-lg)">Email</Text>
          <div aria-hidden="true" />
        </Table.TableHeader>
        {isLoading ? (
          <TableSkeleton rowsCount={5} columnsCount={3} />
        ) : (
          <Table.TableBody
            data={users}
            render={(user) => {
              const fullName = user.fullName?.trim() || "No user name";
              const userWithName = { ...user, fullName };
              const isCurrentUser = user.id === currentUserId;

              return (
                <Table.TableRow key={user.id}>
                  <UserName>
                    <Initials aria-hidden="true">
                      {getInitials(fullName)}
                    </Initials>
                    <Name as="span" fontSize="var(--text-xl)">
                      {fullName}
                    </Name>
                    {isCurrentUser && <YouBadge>YOU</YouBadge>}
                  </UserName>
                  <Text as="span" fontSize="var(--text-xl)">
                    {user.email}
                  </Text>
                  <UserDeleteAction
                    user={userWithName}
                    disabled={user.role === "admin"}
                  />
                </Table.TableRow>
              );
            }}
          />
        )}
      </Table>
    </TableWrap>
  );
}

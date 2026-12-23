import { useEffect } from "react";
import { Search as SearchIcon, Send } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useUser } from "../hooks/useUser";
import { useUsers } from "../hooks/useUsers";
import Btn from "../ui/Btn";
import EmptyState from "../ui/EmptyState";
import ErrorState from "../ui/ErrorState";
import Heading from "../ui/Heading";
import Modal from "../ui/Modal";
import PageHeader from "../ui/PageHeader";
import Pagination from "../ui/Pagination";
import PaginationInfo from "../ui/PaginationInfo";
import Search from "../ui/Search";
import { SearchInputWraper } from "../ui/SearchInputWraper";
import ToolBar from "../ui/ToolBar";
import InviteUserForm from "../features/users/InviteUserForm";
import NoResultsFound from "../features/users/NoResultsFound";
import UserCard from "../features/users/UserCard";
import UserCardSkeleton from "../features/users/UserCardSkeleton";
import UsersTable from "../features/users/UsersTable";
import TextSummary from "../ui/TextSummary";

const SearchToolbar = styled(ToolBar)`
  width: 100%;
`;

const SearchWrap = styled(SearchInputWraper)`
  width: 100%;
`;

const MobileList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin-top: var(--space-4);
`;

const UsersFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  margin-top: auto;
  padding-top: var(--space-6);
`;

export default function Users() {
  const { users, isLoading, error } = useUsers();
  const { user: currentUser } = useUser();
  const isMobile = useMediaQuery("(max-width: 600px)");
  const [searchParams, setSearchParams] = useSearchParams();
  const query = (searchParams.get("query") || "").trim().toLocaleLowerCase();
  const pageSize = 7;
  const requestedPage = Math.max(1, Number(searchParams.get("page")) || 1);

  const filteredUsers = users.filter((user) =>
    `${user.fullName?.trim() || "No user name"} ${user.email}`
      .toLocaleLowerCase()
      .includes(query),
  );
  const pageCount = Math.ceil(filteredUsers.length / pageSize);
  const page = Math.min(requestedPage, Math.max(pageCount, 1));
  const visibleUsers = filteredUsers.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  useEffect(() => {
    if (isLoading || error || !searchParams.has("page") || requestedPage === page)
      return;

    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("page", String(page));
    setSearchParams(nextParams, { replace: true });
  }, [error, isLoading, page, requestedPage, searchParams, setSearchParams]);

  function clearSearch() {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("query");
    nextParams.delete("page");
    setSearchParams(nextParams, { replace: true });
  }

  return (
    <>
      <Heading as="h1" fontSize="var(--text-4xl)">
        Users
      </Heading>
      <PageHeader>
        {!error && (
          <TextSummary isLoading={isLoading}>
            {users.length} users with access to the dashboard
          </TextSummary>
        )}
        
        <Modal>
          <Modal.Open opens="inviteUser">
            <Btn variant="primary">
              <Send size={15} /> Invite new user
            </Btn>
          </Modal.Open>
          <Modal.Window name="inviteUser">
            <InviteUserForm />
          </Modal.Window>
        </Modal>
      </PageHeader>

      <SearchToolbar>
        <SearchWrap>
          <Search placeholder="Search by name or email" clearable>
            <SearchIcon strokeWidth={1.5} size={20} />
          </Search>
        </SearchWrap>
      </SearchToolbar>

      {error ? (
        <ErrorState variant="plain" title="Couldn't load users" message={error.message} />
      ) : isLoading ? (
        isMobile ? (
          <UserCardSkeleton />
        ) : (
          <UsersTable isLoading />
        )
      ) : users.length === 0 ? (
        <EmptyState
          variant="plain"
          title="No users yet"
          message="No users have access to the dashboard yet."
        />
      ) : filteredUsers.length === 0 ? (
        <NoResultsFound onClearSearch={clearSearch} />
      ) : isMobile ? (
        <MobileList>
          {visibleUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isCurrentUser={user.id === currentUser?.id}
            />
          ))}
        </MobileList>
      ) : (
        <UsersTable users={visibleUsers} currentUserId={currentUser?.id} />
      )}

      {!isLoading && !error && filteredUsers.length > 0 && (
        <UsersFooter>
          <PaginationInfo
            pageSize={pageSize}
            count={filteredUsers.length}
            itemLabel="users"
            countOnly
          />
          <Pagination pageSize={pageSize} count={filteredUsers.length} />
        </UsersFooter>
      )}
    </>
  );
}

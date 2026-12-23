import styled from "styled-components";
import Heading from "../ui/Heading";
import Text from "../ui/Text";
import UserProfileHeader from "../features/account/UserProfileHeader";
import UpdateUserDataForm from "../features/account/UpdateUserDataForm";
import UpdatePasswordForm from "../features/account/UpdatePasswordForm";
import PageHeader from "../ui/PageHeader";
const StyledUserAcount = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 20px auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;
export default function Account() {
  return (
    <>
      <Heading as="h1" fontSize="var(--text-4xl)">
        Update your account
      </Heading>

      <PageHeader>
        <Text fontSize="var(--text-xl)">
          Manage your profile and keep your account secure.
        </Text>
      </PageHeader>
      <StyledUserAcount>
        <UserProfileHeader />
        <UpdateUserDataForm />
        <UpdatePasswordForm />
      </StyledUserAcount>
    </>
  );
}

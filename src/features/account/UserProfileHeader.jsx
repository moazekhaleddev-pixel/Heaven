import { useUser } from "../../hooks/useUser";
import UserAvatar from "../../ui/UserAvatar";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import ErrorState from "../../ui/ErrorState";
import { StyledProfileHeader, UserInfo } from "./ProfileHeaderStyles";
import UserProfileHeaderSkeleton from "./UserProfileHeaderSkeleton";

export default function UserProfileHeader() {
  const { user, isLoading, error } = useUser();

  if (isLoading) {
    return <UserProfileHeaderSkeleton />;
  }

  if (error) {
    return <ErrorState message="Could not load user profile." />;
  }

  if (!user) {
    return <ErrorState message="No user profile found." />;
  }

  const metadata = user.user_metadata ?? {};
  const fullName =
    metadata.full_name?.trim() || metadata.fullName?.trim() || "User";
  const email = user.email?.trim() || "No email provided";

  return (
    <StyledProfileHeader>
      <UserAvatar size="10rem" showName={false} />
      <UserInfo>
        <Heading as="h2" fontSize="var(--text-2xl)">
          {fullName}
        </Heading>
        <Text fontSize="var(--text-lg)">{email}</Text>
      </UserInfo>
    </StyledProfileHeader>
  );
}

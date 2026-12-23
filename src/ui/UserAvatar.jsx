import styled from "styled-components";
import { useUser } from "../hooks/useUser";
import Text from "./Text";

const DEFAULT_AVATAR = "/default-user.jpeg";

const AvatarImg = styled.img`
  display: block;
  width: ${({ $size }) => $size || " 3.4rem"};
  height: ${({ $size }) => $size || "3.4rem"};
  aspect-ratio: 1 / 1;
  flex-shrink: 0;
  border-radius: var(--radius-full, 9999px);
  object-fit: cover;
  object-position: center;
  border: var(--border);
  background-color: var(--bg-subtle, var(--color-grey-100));
`;
const AvatarContainer = styled.div`
  width: fit-content;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export default function UserAvatar({ size, showName = true }) {
  const { user } = useUser();

  const metadata = user?.user_metadata ?? {};
  const fullName = metadata.full_name?.trim() || "User";
  const rawAvatar = metadata.avatar_url?.trim();
  const avatarSrc = rawAvatar ? rawAvatar : DEFAULT_AVATAR;

  return (
    <AvatarContainer>
      <AvatarImg
        src={avatarSrc}
        alt={`Avatar of ${fullName}`}
        title={fullName}
        $size={size}
        loading="lazy"
        onError={(e) => {
          if (e.currentTarget.src.endsWith(DEFAULT_AVATAR)) return;
          e.currentTarget.src = DEFAULT_AVATAR;
        }}
      />
      {showName && <Text>{fullName}</Text>}
    </AvatarContainer>
  );
}

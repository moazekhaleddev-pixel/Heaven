import { LogOut } from "lucide-react";
import { useLogout } from "../../hooks/useLogout";
import Btn from "../../ui/Btn";
import Heading from "../../ui/Heading";
import SpinnerMini from "../../ui/SpinnerMini";
import { StyledFormbtns } from "../../ui/StyledFormBtns";
import Text from "../../ui/Text";

export default function LogoutConfirmation({ onCloseModal }) {
  const { logout, isLoading } = useLogout();

  function handleLogout() {
    if (isLoading) return;
    logout(undefined, {
      onSuccess: () => onCloseModal?.(),
    });
  }

  return (
    <>
      <Heading as="h2">Log out?</Heading>
      <Text fontSize="var(--text-lg)" margin="0 0 var(--space-3) 0">
        Are you sure you want to log out of your account?
      </Text>
      <StyledFormbtns>
        <Btn
          type="button"
          withBorder={true}
          variant="secondary"
          disabled={isLoading}
          onClick={() => {
            if (isLoading) return;
            onCloseModal?.();
          }}
        >
          Cancel
        </Btn>
        <Btn
          type="button"
          variant="danger"
          disabled={isLoading}
          onClick={handleLogout}
        >
          {isLoading ? (
            <SpinnerMini />
          ) : (
            <>
              <LogOut size={15} />
              Log out
            </>
          )}
        </Btn>
      </StyledFormbtns>
    </>
  );
}

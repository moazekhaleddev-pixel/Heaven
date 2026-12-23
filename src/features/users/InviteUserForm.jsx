import { useForm } from "react-hook-form";
import styled from "styled-components";
import { useInviteUser } from "../../hooks/useInviteUser";
import Btn from "../../ui/Btn";
import Heading from "../../ui/Heading";
import { StyledInput, StyledLabel } from "../../ui/Input";
import InputContainer from "../../ui/InputContainer";
import SpinnerMini from "../../ui/SpinnerMini";
import { StyledForm } from "../../ui/StyledForm";
import { StyledFormbtns } from "../../ui/StyledFormBtns";
import Text from "../../ui/Text";
import { Send } from "lucide-react";

const CheckboxRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: var(--border);
  border-radius: var(--radius-md);
  background-color: var(--bg-surface-2);
`;

const StyledCheckbox = styled.input`
  flex-shrink: 0;
  width: var(--icon-md);
  height: var(--icon-md);
  margin-top: var(--space-1);
  accent-color: var(--brand);
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const CheckboxTextGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
`;

export default function InviteUserForm({ onCloseModal }) {
  const { inviteUser, isLoading } = useInviteUser();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      isAdmin: false,
    },
  });

  function onSubmit({ fullName, email, isAdmin }) {
    if (isLoading) return;
    inviteUser(
      { fullName, email, isAdmin },
      {
        onSuccess: () => {
          reset();
          onCloseModal?.();
        },
      },
    );
  }

  return (
    <StyledForm onSubmit={handleSubmit(onSubmit)} noValidate>
      <Heading as="h2" fontSize="var(--text-3xl)">
        Invite user
      </Heading>
      <Text>
        Send an invitation email so the new staff member can set their password.
      </Text>

      <InputContainer error={errors?.fullName?.message}>
        <StyledLabel htmlFor="fullName">Full name</StyledLabel>
        <StyledInput
          id="fullName"
          type="text"
          placeholder="e.g. Sarah Jenkins"
          disabled={isLoading}
          $error={Boolean(errors?.fullName?.message)}
          {...register("fullName", {
            required: "Full name is required",
            validate: (value) =>
              value.trim().length > 0 || "Full name is required",
          })}
        />
      </InputContainer>

      <InputContainer error={errors?.email?.message}>
        <StyledLabel htmlFor="email">Email</StyledLabel>
        <StyledInput
          id="email"
          type="email"
          placeholder="name@example.com"
          disabled={isLoading}
          $error={Boolean(errors?.email?.message)}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Please provide a valid email address",
            },
          })}
        />
      </InputContainer>

      <CheckboxRow>
        <StyledCheckbox
          id="isAdmin"
          type="checkbox"
          disabled={isLoading}
          aria-describedby="isAdmin-help"
          {...register("isAdmin")}
        />
        <CheckboxTextGroup>
          <StyledLabel htmlFor="isAdmin">Invite as admin</StyledLabel>
          <Text id="isAdmin-help" fontSize="var(--text-sm)">
            Admins can manage users and invite or delete staff accounts.
          </Text>
        </CheckboxTextGroup>
      </CheckboxRow>

      <StyledFormbtns>
        <Btn
          variant="secondary"
          type="button"
          disabled={isLoading}
          onClick={(e) => {
            e.preventDefault();
            if (isLoading) return;
            onCloseModal?.();
          }}
        >
          Cancel
        </Btn>
        <Btn
          variant="primary"
          type="submit"
          disabled={isLoading}
          bgColor="var(--brand)"
          bgHover="var(--brand-hover)"
        >
          {isLoading ? (
            <SpinnerMini />
          ) : (
            <>
              <Send size={15} /> Send invitation
            </>
          )}
        </Btn>
      </StyledFormbtns>
    </StyledForm>
  );
}

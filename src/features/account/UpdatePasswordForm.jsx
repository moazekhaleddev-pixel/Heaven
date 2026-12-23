import { useForm } from "react-hook-form";
import { useUpdatePassword } from "../../hooks/useUpdatePassword";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import { StyledForm } from "../../ui/StyledForm";
import { StyledFormbtns } from "../../ui/StyledFormBtns";
import InputContainer from "../../ui/InputContainer";
import { StyledLabel } from "../../ui/Input";
import PasswordInput from "../../ui/PasswordInput";
import Btn from "../../ui/Btn";
import SpinnerMini from "../../ui/SpinnerMini";
import { SectionCard, SectionIntro, FormSection } from "./AccountSectionStyles";
import { KeyRound } from "lucide-react";

export default function UpdatePasswordForm() {
  const { updatePassword, isLoading: isUpdating } = useUpdatePassword();
  const {
    register,
    handleSubmit,
    getValues,
    resetField,
    formState: { errors },
  } = useForm({
    defaultValues: {
      password: "",
      passwordConfirm: "",
    },
  });

  function handleCancel() {
    if (isUpdating) return;
    resetField("password");
    resetField("passwordConfirm");
  }

  function onSubmit({ password }) {
    if (isUpdating) return;
    updatePassword(password, {
      onSuccess: () => {
        resetField("password");
        resetField("passwordConfirm");
      },
    });
  }

  return (
    <SectionCard>
      <SectionIntro>
        <Heading as="h2" fontSize="var(--text-2xl)">
          Update password
        </Heading>
        <Text fontSize="var(--text-lg)">
          Choose a new password with at least 8 characters.
        </Text>
      </SectionIntro>

      <FormSection>
        <StyledForm onSubmit={handleSubmit(onSubmit)}>
          <InputContainer error={errors?.password?.message}>
            <StyledLabel htmlFor="password">New password</StyledLabel>
            <PasswordInput
              id="password"
              autoComplete="new-password"
              disabled={isUpdating}
              $error={Boolean(errors?.password?.message)}
              {...register("password", {
                required: "Enter a new password.",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters.",
                },
              })}
            />
          </InputContainer>

          <InputContainer error={errors?.passwordConfirm?.message}>
            <StyledLabel htmlFor="passwordConfirm">Repeat password</StyledLabel>
            <PasswordInput
              id="passwordConfirm"
              autoComplete="new-password"
              disabled={isUpdating}
              $error={Boolean(errors?.passwordConfirm?.message)}
              {...register("passwordConfirm", {
                required: "Repeat the new password.",
                validate: (value) =>
                  value === getValues("password") || "Passwords don’t match.",
              })}
            />
          </InputContainer>

          <StyledFormbtns>
            <Btn
              type="button"
              variant="secondary"
              disabled={isUpdating}
              padding="var(--space-3) var(--space-5)"
              onClick={handleCancel}
            >
              Cancel
            </Btn>
            <Btn
              variant="primary"
              disabled={isUpdating}
              padding="var(--space-3) var(--space-5)"
            >
              {isUpdating ? (
                <SpinnerMini />
              ) : (
                <>
                  <KeyRound size={15} />
                  Update password
                </>
              )}
            </Btn>
          </StyledFormbtns>
        </StyledForm>
      </FormSection>
    </SectionCard>
  );
}

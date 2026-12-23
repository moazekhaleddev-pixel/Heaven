import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import styled from "styled-components";
import supabase from "../services/supabase";
import Btn from "../ui/Btn";
import Heading from "../ui/Heading";
import { StyledInput, StyledLabel } from "../ui/Input";
import InputContainer from "../ui/InputContainer";
import Spinner from "../ui/Spinner";
import SpinnerMini from "../ui/SpinnerMini";
import { StyledForm } from "../ui/StyledForm";

const Page = styled.main`
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: var(--space-4);
  background:
    radial-gradient(90% 60% at 50% 0%, var(--brand-soft), transparent 70%),
    var(--bg-page);
`;

const Card = styled.section`
  width: 100%;
  max-width: 42rem;
  padding: var(--space-12);
  background: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);

  @media (max-width: 480px) {
    padding: var(--space-6);
  }
`;

const Header = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-6);
  text-align: center;
`;

const Logo = styled.img`
  width: 64px;
  height: auto;
`;

const Description = styled.p`
  margin: 0 0 var(--space-5);
  color: var(--text-secondary);
  text-align: center;
`;

const PasswordWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const PasswordInput = styled(StyledInput)`
  padding-right: var(--space-12);
  color: var(--text-primary);

  &::placeholder {
    color: var(--text-muted);
  }
`;

const ToggleButton = styled(Btn)`
  position: absolute;
  top: 50%;
  right: var(--space-2);
  transform: translateY(-50%);
`;

const Message = styled.p`
  margin: 0 0 var(--space-4);
  color: ${({ $error }) =>
    $error ? "var(--danger)" : "var(--text-secondary)"};
  text-align: center;
`;

const LoginLink = styled(Link)`
  display: block;
  margin-top: var(--space-4);
  color: var(--text-link);
  text-align: center;
`;

export default function AcceptInvite() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [checkingInvite, setCheckingInvite] = useState(true);
  const [hasInviteSession, setHasInviteSession] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    let isMounted = true;

    async function checkInviteAccess() {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (!isMounted) return;

        setHasInviteSession(
          !error && data.user?.app_metadata?.needs_password_setup === true,
        );
      } catch {
        if (isMounted) setHasInviteSession(false);
      }

      if (isMounted) setCheckingInvite(false);
    }

    checkInviteAccess();

    return () => {
      isMounted = false;
    };
  }, []);

  async function onSubmit({ password }) {
    setSubmitError("");

    const { error: updateError } = await supabase.auth.updateUser({
      password,
    });

    if (updateError) {
      setSubmitError(updateError.message);
      return;
    }

    const { data: completionData, error: completionError } =
      await supabase.functions.invoke("manage-users", {
        body: { action: "complete-invite" },
      });

    if (completionError || completionData?.error) {
      setSubmitError(
        completionData?.error ||
          completionError?.message ||
          "Could not finish accepting the invitation. Please try again.",
      );
      return;
    }

    const { error: signOutError } = await supabase.auth.signOut();

    if (signOutError) {
      setSubmitError(
        "Your password was saved, but signing out failed. Please sign out and log in with your new password.",
      );
      return;
    }

    queryClient.clear();
    toast.success("Password set. You can now log in.");
    navigate("/login", { replace: true });
  }

  if (checkingInvite) return <Spinner />;

  return (
    <Page>
      <Card>
        <Header>
          <Logo src="/logo.png" alt="Everewood" />
          <Heading as="h1" color="var(--brand)" fontSize="var(--text-2xl)">
            Set your password
          </Heading>
        </Header>

        {!hasInviteSession ? (
          <>
            <Message $error>
              This invitation link is invalid or has expired. Ask your admin to
              send a new invitation.
            </Message>
            <LoginLink to="/login">Go to login</LoginLink>
          </>
        ) : (
          <>
            <Description>
              Choose a password for your Everewood account.
            </Description>

            <StyledForm onSubmit={handleSubmit(onSubmit)} noValidate>
              <InputContainer error={errors.password?.message}>
                <StyledLabel htmlFor="password">Password</StyledLabel>
                <PasswordWrapper>
                  <PasswordInput
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    disabled={isSubmitting}
                    $error={Boolean(errors.password)}
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters",
                      },
                    })}
                  />
                  <ToggleButton
                    type="button"
                    variant="secondary"
                    withBorder={false}
                    bgColor="transparent"
                    bgHover="transparent"
                    padding="var(--space-1)"
                    width="auto"
                    height="auto"
                    color="var(--text-muted)"
                    disabled={isSubmitting}
                    onClick={() => setShowPassword((shown) => !shown)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </ToggleButton>
                </PasswordWrapper>
              </InputContainer>

              <InputContainer error={errors.confirmPassword?.message}>
                <StyledLabel htmlFor="confirmPassword">
                  Confirm password
                </StyledLabel>
                <PasswordWrapper>
                  <PasswordInput
                    id="confirmPassword"
                    type={showConfirmation ? "text" : "password"}
                    autoComplete="new-password"
                    disabled={isSubmitting}
                    $error={Boolean(errors.confirmPassword)}
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                      validate: (value) =>
                        value === getValues("password") ||
                        "Passwords do not match",
                    })}
                  />
                  <ToggleButton
                    type="button"
                    variant="secondary"
                    withBorder={false}
                    bgColor="transparent"
                    bgHover="transparent"
                    padding="var(--space-1)"
                    width="auto"
                    height="auto"
                    color="var(--text-muted)"
                    disabled={isSubmitting}
                    onClick={() => setShowConfirmation((shown) => !shown)}
                    aria-label={
                      showConfirmation ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmation ? <EyeOff size={20} /> : <Eye size={20} />}
                  </ToggleButton>
                </PasswordWrapper>
              </InputContainer>

              {submitError && <Message $error>{submitError}</Message>}

              <Btn
                type="submit"
                variant="primary"
                width="100%"
                disabled={isSubmitting}
              >
                {isSubmitting ? <SpinnerMini /> : "Set password and continue"}
              </Btn>
            </StyledForm>
          </>
        )}
      </Card>
    </Page>
  );
}

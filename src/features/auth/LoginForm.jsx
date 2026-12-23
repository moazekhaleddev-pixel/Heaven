import { useForm } from "react-hook-form";
import styled from "styled-components";
import { useLogin } from "../../hooks/useLogin";
import Btn from "../../ui/Btn";
import Heading from "../../ui/Heading";
import { StyledInput, StyledLabel } from "../../ui/Input";
import InputContainer from "../../ui/InputContainer";
import PasswordInput from "../../ui/PasswordInput";
import SpinnerMini from "../../ui/SpinnerMini";
import { StyledForm } from "../../ui/StyledForm";

const LoginCard = styled.div`
  width: 100%;
  max-width: 42rem;
  padding: var(--space-12);
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
`;

const BrandHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-2);
  margin-bottom: var(--space-6);
`;

const LogoImg = styled.img`
  width: 80px;
  height: auto;
`;

const LoginInput = styled(StyledInput)`
  color: var(--text-primary);
  font-size: var(--text-lg);
  &::placeholder {
    color: var(--text-muted);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { login, isLoading, error } = useLogin();

  function onSubmit({ email, password }) {
    if (isLoading) return;
    login({ email, password });
  }

  return (
    <LoginCard>
      <BrandHeader>
        <LogoImg src="/logo.png" alt="Heaven logo" />
        <Heading as="h2" color="var(--brand)" fontSize="var(--text-2xl)">
          Log in to Heaven
        </Heading>
      </BrandHeader>

      <StyledForm onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputContainer error={errors?.email?.message || error?.message}>
          <StyledLabel htmlFor="email">Email address</StyledLabel>
          <LoginInput
            id="email"
            type="email"
            placeholder="name@example.com"
            autoComplete="username"
            disabled={isLoading}
            $error={Boolean(errors?.email?.message || error?.message)}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Please provide a valid email address",
              },
            })}
          />
        </InputContainer>

        <InputContainer error={errors?.password?.message || error?.message}>
          <StyledLabel htmlFor="password">Password</StyledLabel>
          <PasswordInput
            id="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            disabled={isLoading}
            $error={Boolean(errors?.password?.message || error?.message)}
            {...register("password", {
              required: "Password is required",
            })}
          />
        </InputContainer>

        <Btn
          type="submit"
          variant="primary"
          width="100%"
          margin="var(--space-2) 0 0 0"
          disabled={isLoading}
        >
          {isLoading ? <SpinnerMini /> : "Log in"}
        </Btn>
      </StyledForm>
    </LoginCard>
  );
}

import styled from "styled-components";
import LoginForm from "../features/auth/LoginForm";

const StyledLogin = styled.main`
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: var(--space-4);
  background:
    radial-gradient(90% 60% at 50% 0%, var(--brand-soft), transparent 70%),
    var(--bg-page);
`;

function Login() {
  return (
    <StyledLogin>
      <LoginForm />
    </StyledLogin>
  );
}

export default Login;

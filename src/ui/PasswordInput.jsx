import { useState } from "react";
import styled from "styled-components";
import { Eye, EyeOff } from "lucide-react";
import Btn from "./Btn";
import { StyledInput } from "./Input";

const PasswordWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const StyledPasswordInput = styled(StyledInput)`
  color: var(--text-primary);
  font-size: var(--text-lg);
  padding-right: var(--space-12);

  &::placeholder {
    color: var(--text-muted);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const PasswordToggleBtn = styled(Btn)`
  position: absolute;
  right: var(--space-3);
  top: 50%;
  transform: translateY(-50%);
`;

export default function PasswordInput({ disabled = false, ...props }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <PasswordWrapper>
      <StyledPasswordInput
        type={showPassword ? "text" : "password"}
        disabled={disabled}
        {...props}
      />
      <PasswordToggleBtn
        type="button"
        variant="secondary"
        withBorder={false}
        bgColor="transparent"
        bgHover="transparent"
        padding="var(--space-1)"
        width="auto"
        height="auto"
        color="var(--text-muted)"
        hoverColor="var(--text-primary)"
        disabled={disabled}
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </PasswordToggleBtn>
    </PasswordWrapper>
  );
}

import { Check } from "lucide-react";
import styled, { css } from "styled-components";

const StyledLabel = styled.label`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  background-color: var(--bg-surface);
  gap: var(--space-3);
  padding: var(--space-6) var(--space-8);
  border: var(--border);
  position: relative;
  border-radius: var(--radius-lg);
  ${({ $checked }) => {
    return (
      $checked &&
      css`
        border-color: var(--brand-active);
        background-color: var(--brand-soft);
      `
    );
  }}
  cursor: pointer;
`;
const ControlsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3);
`;
const Content = styled.div`
  flex: 1 1 300px;
  max-width: 100%;
`;
const HiddenCheckbox = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`;
const StyledCheckBox = styled.span`
  width: 25px;
  height: 25px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  ${({ $checked }) => {
    return $checked
      ? css`
          background-color: var(--brand);
        `
      : css`
          border: var(--border);
          background-color: transparent;
        `;
  }}
  & >svg {
    color: var(--text-primary-brn);
  }
`;
const IconBox = styled.div`
  display: inline-block;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-surface-2);
  border-radius: var(--radius-sm);
  flex-grow: 0;
  ${({ $checked }) => {
    return (
      $checked &&
      css`
        background-color: var(--bg-surface);
      `
    );
  }}
`;
const CheckPadge = styled.span`
  background-color: var(--brand);
  padding: 3px 10px;
  color: var(--text-primary-brn);
  border-radius: var(--radius-full);
  border: var(--border);
  font-size: var(--text-lg);
  align-self: flex-start;
  text-transform: uppercase;
`;
export default function CheckBoxCard({
  onChange,
  checked,
  id,
  disabled,
  children,
  padge,
  icon,
}) {
  return (
    <StyledLabel htmlFor={id} $checked={checked}>
      <ControlsGroup>
        <HiddenCheckbox
          type="checkbox"
          id={id}
          disabled={disabled}
          onChange={onChange}
        />
        <StyledCheckBox $checked={checked}>
          {checked && <Check size={15} />}
        </StyledCheckBox>
        <IconBox>{icon}</IconBox>
      </ControlsGroup>
      <Content>{children}</Content>
      {checked && <CheckPadge>{padge}</CheckPadge>}
    </StyledLabel>
  );
}

import styled, { keyframes } from "styled-components";
import Btn from "./Btn";

const pressPulse = keyframes`
  0% {
    opacity: 0;
    transform: scale(1);
  }

  40% {
    opacity: 1;
  }

  100% {
    opacity: 0;
    transform: scale(1.15);
  }
`;

const StyledThemeButton = styled(Btn)`
  position: relative;
  z-index: var(--z-base);

  && {
    background: none;
    color: ${({ $selected }) =>
      $selected ? "var(--brand)" : "var(--text-secondary)"};
    transition: color var(--duration-base) var(--ease-standard);
  }

  &&:hover:not(:disabled) {
    background: none;
    color: ${({ $selected }) =>
      $selected ? "var(--brand)" : "var(--text-primary)"};
  }

  svg {
    width: var(--icon-sm);
    height: var(--icon-sm);
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border: var(--border-width) solid var(--brand);
    border-radius: var(--radius-full);
    opacity: 0;
    pointer-events: none;
  }

  [data-interacted="true"] &[aria-pressed="true"]::after {
    animation: ${pressPulse} var(--duration-base) var(--ease-standard);
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      transition: none;
    }

    [data-interacted="true"] &[aria-pressed="true"]::after {
      animation: none;
    }
  }
`;

export default function ThemeToggleBtn({
  value,
  selected,
  onSelect,
  label,
  children,
}) {
  return (
    <StyledThemeButton
      type="button"
      variant="secondary"
      rad="var(--radius-full)"
      withBorder={false}
      padding="var(--space-3)"
      $selected={selected}
      aria-label={label}
      aria-pressed={selected}
      title={label}
      onClick={() => onSelect(value)}
    >
      {children}
    </StyledThemeButton>
  );
}

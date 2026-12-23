import styled, { css } from "styled-components";

// Step 1: Base styles (DRY Principle - strictly not repeated)
const baseStyles = css`
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  gap: var(--space-3);
  font-size: var(--text-xl);
  font-family: inherit;
  line-height: var(--leading-normal);
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

// Step 2: 3 Main Variants
const variants = {
  primary: css`
    background-color: var(--brand);
    /* color: var(--text-primary); */
    color: var(--text-primary-brn);
    &:hover:not(:disabled) {
      background-color: var(--brand-hover);
    }
  `,
  secondary: css`
    color: var(--text-primary);
    background-color: var(--bg-surface);

    &:hover:not(:disabled) {
      background-color: var(--bg-surface-2);
    }
  `,
  danger: css`
    color: var(--text-primary);
    background-color: var(--danger-soft);

    &:hover:not(:disabled) {
      background-color: var(--red-500);
    }
  `,
};

// Step 3: Styled button with dynamic customization props
const StyledButton = styled.button.withConfig({
  shouldForwardProp: (prop) =>
    ![
      "variant",
      "rad",
      "withBorder",
      "padding",
      "margin",
      "bgColor",
      "bgHover",
      "color",
      "hoverColor",
      "borderColor",
      "borderHover",
      "fontSize",
      "width",
      "height",
      "gap",
      "justifyContent",
      "$variant",
      "$rad",
      "$withBorder",
      "$padding",
      "$margin",
      "$bgColor",
      "$bgHover",
      "$color",
      "$hoverColor",
      "$borderColor",
      "$borderHover",
      "$fontSize",
      "$width",
      "$height",
      "$gap",
      "$justifyContent",
    ].includes(prop),
})`
  ${baseStyles}

  /* Variant styles with secondary as default fallback */
  ${({ $variant }) => variants[$variant] || variants.secondary}

  /* Border radius (default: var(--radius-sm)) */
  border-radius: ${({ $rad }) => $rad || "var(--radius-sm)"};

  /* Border handling (default: withBorder = true) */
  ${({ $withBorder, $borderColor }) =>
    $withBorder !== false
      ? css`
          border: var(--border);
          ${$borderColor &&
          css`
            border-color: ${$borderColor};
          `}
        `
      : css`
          border: none;
        `}

  /* Padding (default: var(--space-5) var(--space-6)) */
  padding: ${({ $padding }) => $padding || "var(--space-4) var(--space-5)"};

  /* Dynamic Overrides */
  ${({ $margin }) =>
    $margin &&
    css`
      margin: ${$margin};
    `}
  ${({ $fontSize }) =>
    $fontSize &&
    css`
      font-size: ${$fontSize};
    `}
  ${({ $width }) =>
    $width &&
    css`
      width: ${$width};
    `}
  ${({ $height }) =>
    $height &&
    css`
      height: ${$height};
    `}
  ${({ $gap }) =>
    $gap &&
    css`
      gap: ${$gap};
    `}
  ${({ $justifyContent }) =>
    $justifyContent &&
    css`
      justify-content: ${$justifyContent};
    `}
  ${({ $color }) =>
    $color &&
    css`
      color: ${$color};
    `}
  ${({ $bgColor }) =>
    $bgColor &&
    css`
      background-color: ${$bgColor};
    `}
  ${({ $align }) =>
    $align &&
    css`
      justify-content: ${$align};
    `}
  
  /* Dynamic Hover Overrides */
  &:hover:not(:disabled) {
    ${({ $bgHover }) =>
      $bgHover &&
      css`
        background-color: ${$bgHover};
      `}
    ${({ $hoverColor }) =>
      $hoverColor &&
      css`
        color: ${$hoverColor};
      `}
    ${({ $borderHover }) =>
      $borderHover &&
      css`
        border-color: ${$borderHover};
      `}
  }
`;

export default function Btn({
  variant = "secondary",
  rad = "var(--radius-sm)",
  withBorder = true,
  padding,
  margin,
  bgColor,
  bgHover,
  color,
  hoverColor,
  borderColor,
  borderHover,
  fontSize,
  width,
  height,
  gap,
  justifyContent,
  children,
  type,
  disabled = false,
  onClick,
  align,
  ...rest
}) {
  return (
    <StyledButton
      $variant={variant}
      $rad={rad}
      $withBorder={withBorder}
      $padding={padding}
      $margin={margin}
      $bgColor={bgColor}
      $bgHover={bgHover}
      $color={color}
      $hoverColor={hoverColor}
      $borderColor={borderColor}
      $borderHover={borderHover}
      $fontSize={fontSize}
      $width={width}
      $height={height}
      $gap={gap}
      $justifyContent={justifyContent}
      $align={align}
      type={type}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </StyledButton>
  );
}

import styled from "styled-components";

const headingSizes = {
  h1: "var(--text-3xl)",
  h2: "var(--text-2xl)",
  h3: "var(--text-xl)",
  h4: "var(--text-lg)",
  h5: "var(--text-md)",
  h6: "var(--text-sm)",
};

const headingWeights = {
  h1: "var(--weight-bold)",
  h2: "var(--weight-bold)",
  h3: "var(--weight-bold)",
  h4: "var(--weight-semibold)",
  h5: "var(--weight-medium)",
  h6: "var(--weight-medium)",
};

const Heading = styled.h1.withConfig({
  shouldForwardProp: (prop) =>
    !["fontSize", "fontWeight", "color", "textAlign", "margin"].includes(prop),
})`
  font-family: var(--font-heading);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  margin: ${(props) => props.margin || props.$margin || 0};

  color: ${(props) => props.color || props.$color || "var(--text-primary)"};

  font-size: ${(props) => {
    if (props.fontSize || props.$fontSize) return props.fontSize || props.$fontSize;
    const tag = (props.as || "h1").toLowerCase();
    return headingSizes[tag] || headingSizes.h1;
  }};

  font-weight: ${(props) => {
    if (props.fontWeight || props.$fontWeight) return props.fontWeight || props.$fontWeight;
    const tag = (props.as || "h1").toLowerCase();
    return headingWeights[tag] || headingWeights.h1;
  }};

  ${(props) =>
    (props.textAlign || props.$textAlign) &&
    `text-align: ${props.textAlign || props.$textAlign};`}
`;

export default Heading;
export { Heading };

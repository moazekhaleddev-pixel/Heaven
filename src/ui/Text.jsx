import styled from "styled-components";

const Text = styled.p.withConfig({
  shouldForwardProp: (prop) =>
    ![
      "fontSize",
      "fontWeight",
      "color",
      "textAlign",
      "margin",
      "lineClamp",
    ].includes(prop),
})`
  font-family: var(--font-body);
  line-height: var(--leading-normal);
  margin: ${(props) => props.margin || props.$margin || 0};

  color: ${(props) => props.color || props.$color || "var(--text-secondary)"};
  font-size: ${(props) =>
    props.fontSize || props.$fontSize || "var(--text-md)"};
  font-weight: ${(props) =>
    props.fontWeight || props.$fontWeight || "var(--weight-regular)"};

  ${(props) =>
    (props.textAlign || props.$textAlign) &&
    `text-align: ${props.textAlign || props.$textAlign};`}

  ${(props) => {
    const clamp = props.lineClamp || props.$lineClamp;
    if (!clamp) return "";
    return `
      display: -webkit-box;
      -webkit-line-clamp: ${clamp};
      -webkit-box-orient: vertical;
      overflow: hidden;
    `;
  }}
  overflow-wrap: break-word;
  word-break: break-word;
  line-height:1.4;
`;

export default Text;
export { Text };

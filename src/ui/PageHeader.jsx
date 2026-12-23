import styled from "styled-components";

const StyledCabinsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  @media (max-width: 720px) {
    align-items: normal;
    display: flex;
    justify-content: flex-start;
    flex-direction: column;
    gap: var(--space-2);
    & > span {
      align-self: flex-start;
    }
  }
`;

export default function PageHeader({ children }) {
  return <StyledCabinsHeader>{children}</StyledCabinsHeader>;
}

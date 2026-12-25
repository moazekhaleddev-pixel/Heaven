import styled from "styled-components";

const StyledStats = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-6);

  & > * {
    flex: 1 1 var(--card-min-width);
    min-width: 0;
  }
`;

export default function Stats({ children,isLoading }) {
  if(isLoading) return "loading"
  return <StyledStats>{children}</StyledStats>;
}

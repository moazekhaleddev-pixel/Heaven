import styled from "styled-components";
import Logo from "./Logo";
import { ProgressBar } from "premium-react-loaders";
import { useLoader } from "../contexts/LoaderContext";
import HeaderNav from "./HeaderNav";
const StyledHeader = styled.header`
  grid-column: 1 / -1;
  padding: var(--space-4) var(--space-5);
  background-color: var(--bg-surface);
  display: flex;
  align-items: center;
  border-bottom: var(--border);
  position: relative;
  justify-content: space-between;
`;
const StyledLoadingBar = styled.div`
  position: absolute;
  top: 100%;
  width: 100%;
  left: 0;
`;
export default function Header() {
  const { isLoading } = useLoader();
  return (
    <>
      <StyledHeader>
        <Logo />
        <HeaderNav />
        {isLoading && (
          <StyledLoadingBar>
            <ProgressBar indeterminate height={1} color="var(--brand)" />
          </StyledLoadingBar>
        )}
      </StyledHeader>
    </>
  );
}

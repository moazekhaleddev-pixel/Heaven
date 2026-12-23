import styled from "styled-components";
import Header from "./Header";
import Main from "./Main";
import SideBar from "./SideBar";

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-columns: 4.9rem 1fr;
  grid-template-rows: auto 1fr;
  height: 100vh;
  
`;

export default function AppLayout() {
  return (
    <>
      <StyledAppLayout>
        <Header />
        <SideBar />
        <Main />
      </StyledAppLayout>
    </>
  );
}

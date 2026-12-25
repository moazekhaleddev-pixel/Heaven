import styled from "styled-components";
import Filters from "../ui/Filters";
import Heading from "../ui/Heading";
import PageHeader from "../ui/PageHeader";
import Text from "../ui/Text";
import DashboardLayout from "../features/dashboard/DashboardLayout";

const DashboardFilterWraper = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-5);
  border: var(--border);
  border-radius: var(--radius-md);
  background-color: var(--bg-surface);

  & > button {
    border-radius: var(--radius-md) !important;
    min-width: fit-content;
    font-size: var(--text-lg);
    flex: 1;
    border: none !important;
  }
`;
export default function Dashboard() {
 
  

  return (
    <>
      <Heading as="h1" fontSize="var(--text-4xl)">
        Dashboard
      </Heading>
      <PageHeader>
        <Text fontSize="var(--text-xl)">
          Overview of bookings, cabins, and hotel activity
        </Text>
        <DashboardFilterWraper>
          <Filters defaultValue="7" paramField="last">
            <Filters.FilterBtn value="7">Last 7 days</Filters.FilterBtn>
            <Filters.FilterBtn value="30">Last 30 days</Filters.FilterBtn>
            <Filters.FilterBtn value="90">Last 90 days</Filters.FilterBtn>
          </Filters>
        </DashboardFilterWraper>
      </PageHeader>
      <DashboardLayout></DashboardLayout>
    </>
  );
}

import Heading from "../ui/Heading";
import PageHeader from "../ui/PageHeader";
import Text from "../ui/Text";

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
      </PageHeader>
    </>
  );
}

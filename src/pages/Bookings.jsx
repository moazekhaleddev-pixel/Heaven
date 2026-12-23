import { SearchIcon } from "lucide-react";
import BookingsCards from "../features/bookings/BookingsCards";
import BookingsSummary from "../features/bookings/BookingsSummary";
import BookingsTable from "../features/bookings/BookingsTable";
import { SearchInputWraper } from "../ui/SearchInputWraper";
import { useMediaQuery } from "../hooks/useMediaQuery";
import Heading from "../ui/Heading";
import Search from "../ui/Search";
import ToolBar from "../ui/ToolBar";
import { FiltersWraper } from "../ui/FiltersWraper";
import Filters from "../ui/Filters";
import Select from "../ui/Select";
import BookingsPagination from "../features/bookings/BookingsPagination";
import PageHeader from "../ui/PageHeader";
const sortByDates = [
  { value: "start_date-asc", label: "Start date (earlier first)" },
  { value: "start_date-desc", label: "Start date (recent first)" },
  { value: "created_at-desc", label: "Booking date (recent first)" },
  { value: "created_at-asc", label: "Booking date (earlier first)" },
];

const sortByPrices = [
  { value: "total_price-desc", label: "Total amount (high first)" },
  { value: "total_price-asc", label: "Total amount (low first)" },
];
export default function Bookings() {
  const matches = useMediaQuery("(max-width: 900px)");
  return (
    <>
      <Heading as="h1" fontSize="var(--text-4xl)">
        Bookings
      </Heading>
      <PageHeader>
        <BookingsSummary />
      </PageHeader>
      <ToolBar>
        <SearchInputWraper>
          <Search placeholder="Search by guest, email or cabin" clearable>
            <SearchIcon strokeWidth={1.5} size={20} />
          </Search>
        </SearchInputWraper>
        <FiltersWraper>
          <Filters paramField="status" defaultValue="all">
            <Filters.FiltersList>
              <Filters.FilterBtn value="all">All</Filters.FilterBtn>
              <Filters.FilterBtn value="unconfirmed">
                Unconfirmed
              </Filters.FilterBtn>
              <Filters.FilterBtn value="checked-in">
                Checked in
              </Filters.FilterBtn>
              <Filters.FilterBtn value="checked-out">
                Checked out
              </Filters.FilterBtn>
            </Filters.FiltersList>
          </Filters>
        </FiltersWraper>
        <Select options={sortByDates} urlField="sortByDates" />
        <Select options={sortByPrices} urlField="sortByPrices" />
      </ToolBar>
      {matches ? <BookingsCards /> : <BookingsTable />}
      <BookingsPagination />
    </>
  );
}

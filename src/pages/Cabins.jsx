import CabinList from "../features/cabins/CabinList";
import Heading from "../ui/Heading";
import PageHeader from "../ui/PageHeader";
import AddCabin from "../features/cabins/AddCabin";
import Filters from "../ui/Filters";
import { Search as SearchIcon } from "lucide-react";
import Search from "../ui/Search";
import { FiltersWraper } from "../ui/FiltersWraper";
import { SearchInputWraper } from "../ui/SearchInputWraper";
import Select from "../ui/Select";
import CabinsSummary from "../features/cabins/CabinsSummary";
import ToolBar from "../ui/ToolBar";

export default function Cabins() {
  return (
    <>
      <Heading as="h1" fontSize="var(--text-4xl)">
        All Cabins
      </Heading>
      <PageHeader>
        <CabinsSummary />
        <AddCabin />
      </PageHeader>
      <ToolBar>
        <SearchInputWraper>
          <Search placeholder="Search by name or desc" clearable>
            <SearchIcon strokeWidth={1.5} size={20} />
          </Search>
        </SearchInputWraper>
        <FiltersWraper>
          <Filters paramField="discount" defaultValue="all">
            <Filters.FiltersList>
              <Filters.FilterBtn value="all">All</Filters.FilterBtn>
              <Filters.FilterBtn value="with-discount">
                With discound
              </Filters.FilterBtn>
              <Filters.FilterBtn value="no-discount">
                No discount
              </Filters.FilterBtn>
            </Filters.FiltersList>
          </Filters>
        </FiltersWraper>
        <Select
          options={[
            { value: "any", label: "Any capacity" },
            { value: "2", label: "2+ guests" },
            { value: "4", label: "4+ guests" },
            { value: "6", label: "6+ guests" },
          ]}
          urlField="capacity"
        />
        <Select
          options={[
            { value: "name", label: "Sort Name" },
            { value: "price-high-to-low", label: "Price: high to low" },
            { value: "price-low-to-high", label: "Price: low to heigh" },
            { value: "capacity", label: "Capacity" },
            { value: "biggest-discount", label: "Biggest descount" },
          ]}
          urlField="sortby"
        />
      </ToolBar>
      <CabinList />
    </>
  );
}

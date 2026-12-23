import styled from "styled-components";
import CabinCardSkeleton from "./CabinCardSkeleton";
import Cabin from "./Cabin";
import ErrorState from "../../ui/ErrorState";
import EmptyState from "../../ui/EmptyState";
import { useCabins } from "../../hooks/useCabins";
import Menus from "../../ui/Menus";
import { useSearchParams } from "react-router-dom";
import NoResultsFound from "../../ui/NoResultsFound";

const StyledCabinsList = styled.div`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(min(100%, var(--card-min-width)), 1fr)
  );
  gap: var(--space-6);
  margin-top: var(--space-8);
`;

export default function CabinList() {
  const { data: cabins, error, isLoading } = useCabins();
  const [searchParams, setSearchParams] = useSearchParams();
  if (isLoading) return <CabinCardSkeleton />;
  if (error)
    return <ErrorState variant="plain" title="Couldn't load cabins" message={error.message} />;
  if (!cabins?.length)
    return (
      <EmptyState variant="plain" title="No cabins yet" message="Start by adding a cabin." />
    );

  const discountFilter = searchParams.get("discount") || "all";
  const capacityFilter = searchParams.get("capacity") || "any";
  const sortBy = searchParams.get("sortby") || "name";
  const query = (searchParams.get("query") || "").trim().toLocaleLowerCase();
  const hasSearch = Boolean(query);
  const hasDiscountFilter = ["with-discount", "no-discount"].includes(discountFilter);
  const hasCapacityFilter = ["2", "4", "6"].includes(capacityFilter);
  const hasFilters = hasDiscountFilter || hasCapacityFilter;

  function handleClear() {
    const nextParams = new URLSearchParams(searchParams);
    if (hasSearch) nextParams.delete("query");
    if (hasDiscountFilter) nextParams.delete("discount");
    if (hasCapacityFilter) nextParams.delete("capacity");
    setSearchParams(nextParams, { replace: true });
  }

  let displayedCabins = cabins
    .filter(({ name, description }) => {
      return (
        !hasSearch ||
        name?.toLocaleLowerCase().includes(query) ||
        description?.toLocaleLowerCase().includes(query)
      );
    })
    .filter(({ discount }) => {
      if (discountFilter === "with-discount") return discount > 0;
      if (discountFilter === "no-discount") return discount === 0;
      return true;
    })
    .filter(({ max_capacity: capacity }) => {
      if (capacityFilter === "2") return capacity >= 2;
      if (capacityFilter === "4") return capacity >= 4;
      if (capacityFilter === "6") return capacity >= 6;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-high-to-low")
        return b["regular_price"] - a["regular_price"];
      if (sortBy === "price-low-to-high")
        return a["regular_price"] - b["regular_price"];
      if (sortBy === "capacity") return b["max_capacity"] - a["max_capacity"];
      if (sortBy === "biggest-discount") return b.discount - a.discount;
      return a.name.localeCompare(b.name);
    });

  if (!displayedCabins.length) {
    const actionLabel = hasSearch
      ? hasFilters ? "Clear search and filters" : "Clear search"
      : "Clear filters";
    const description = hasSearch
      ? hasFilters ? "Try a different search or clear the filters." : "Try a different search."
      : "Try different filters.";

    return (
      <NoResultsFound
        title={hasSearch ? "No cabins found" : "No cabins match your filters"}
        description={description}
        actionLabel={actionLabel}
        onAction={handleClear}
      />
    );
  }

  return (
    <Menus>
      <StyledCabinsList>
        {displayedCabins.map((cabin) => <Cabin cabin={cabin} key={cabin.id} />)}
      </StyledCabinsList>
    </Menus>
  );
}

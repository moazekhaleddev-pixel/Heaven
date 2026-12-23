import { useSearchParams } from "react-router-dom";
import EmptyState from "../../ui/EmptyState";
import NoResultsFound from "../../ui/NoResultsFound";

export default function BookingsEmptyState({ count = 0 }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const hasSearch = Boolean(searchParams.get("query")?.trim());
  const status = searchParams.get("status");
  const hasFilter = Boolean(status && status !== "all");
  const page = Number(searchParams.get("page")) || 1;

  function goToFirstPage() {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("page");
    setSearchParams(nextParams, { replace: true });
  }

  function handleClear() {
    const nextParams = new URLSearchParams(searchParams);
    if (hasSearch) nextParams.delete("query");
    if (hasFilter) nextParams.delete("status");
    nextParams.delete("page");
    setSearchParams(nextParams, { replace: true });
  }

  if (count > 0 && page > 1)
    return (
      <NoResultsFound
        title="No bookings on this page"
        description="Return to the first page to see the results."
        actionLabel="Go to first page"
        onAction={goToFirstPage}
      />
    );

  if (!hasSearch && !hasFilter)
    return <EmptyState variant="plain" title="No bookings yet" message="There are no bookings to display yet." />;

  const actionLabel = hasSearch
    ? hasFilter ? "Clear search and filters" : "Clear search"
    : "Clear filters";
  const description = hasSearch
    ? hasFilter ? "Try a different search or clear the filters." : "Try a different search."
    : "Try different filters.";

  return (
    <NoResultsFound
      title={hasSearch ? "No bookings found" : "No bookings match your filters"}
      description={description}
      actionLabel={actionLabel}
      onAction={handleClear}
    />
  );
}

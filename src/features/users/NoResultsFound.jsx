import NoResultsFound from "../../ui/NoResultsFound";

export default function UserNoResultsFound({ onClearSearch }) {
  return (
    <NoResultsFound
      title="No users found"
      description="Try a different search."
      actionLabel="Clear search"
      onAction={onClearSearch}
    />
  );
}

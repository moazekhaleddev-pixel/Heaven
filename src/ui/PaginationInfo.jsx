import { useSearchParams } from "react-router-dom";
import TextSummary from "./TextSummary";

export default function PaginationInfo({
  pageSize,
  count,
  isLoading,
  itemLabel = "bookings",
  countOnly = false,
}) {
  const [searchParams] = useSearchParams();
  const page = searchParams.get("page") || 1;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, count);
  return (
    <TextSummary isLoading={isLoading}>
      {countOnly
        ? `${count} ${itemLabel}`
        : `Showing ${from}–${to} of ${count} ${itemLabel}`}
    </TextSummary>
  );
}

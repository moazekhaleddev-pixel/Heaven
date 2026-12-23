import styled from "styled-components";
import { useSearchParams } from "react-router-dom";
import Pagination from "../../ui/Pagination";
import PaginationInfo from "../../ui/PaginationInfo";
import { useGetBookings } from "../../hooks/useGetBookings";

const StyledBookingsPagination = styled.div`
  padding: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
`;
export default function BookingsPagination() {
  const {
    data: { count },
    isLoading,
    error,
  } = useGetBookings();
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  if (error || (!isLoading && (!count || page > Math.ceil(count / 7)))) return null;

  return (
    <StyledBookingsPagination>
      <PaginationInfo
        pageSize={7}
        count={count}
        isLoading={isLoading}
      ></PaginationInfo>
      <Pagination pageSize={7} count={count} />
    </StyledBookingsPagination>
  );
}

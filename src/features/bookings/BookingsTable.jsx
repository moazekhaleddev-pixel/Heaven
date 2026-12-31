import { format, isToday } from "date-fns";
import Table from "../../ui/Table";
import Text from "../../ui/Text";
import { formatCurrency, formatDistanceFromNow } from "../../utils/helpers";
import { BookingStatus } from "../../ui/BookingStatus";
import styled from "styled-components";
import TableSkeleton from "../../ui/TableSkeleton";
import ErrorState from "../../ui/ErrorState";
import { useGetBookings } from "../../hooks/useGetBookings";
import Menus from "../../ui/Menus";
import BookingsEmptyState from "./BookingsEmptyState";
import BookingsMenu from "../../ui/BookingsMenu";
const Col = styled.div`
  display: flex;
  flex-direction: column;
`;
const PrimaryText = styled(Text)`
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
`;

export default function BookingsTable() {
  const {
    data: { bookings, count },
    isLoading,
    error,
  } = useGetBookings();
  if (error)
    return <ErrorState variant="plain" title="Couldn't load bookings" message={error.message} />;
  if (!isLoading && !bookings?.length) return <BookingsEmptyState count={count} />;
  return (
    <Menus>
      <Table
        style={{
          marginTop: "2rem",
        }}
        grid="0.6fr 2fr 2.4fr 1.4fr 1fr 3.2rem"
        minWidth="76rem"
      >
        <Table.TableHeader>
          <div>cabin</div>
          <div>guest</div>
          <div>dates</div>
          <div>status</div>
          <div>amount</div>
        </Table.TableHeader>
        {isLoading ? (
          <TableSkeleton rowsCount={5} />
        ) : (
          <Table.TableBody
            data={bookings}
            render={({
              id,
              start_date: startDate,
              end_date: endDate,
              nights_num: nightsNum,
              total_price: totalPrice,
              status,
              cabin: { name: cabinName },
              guest: { name: guestName, email },
            }) => {
              return (
                <Table.TableRow key={id}>
                  <div>
                    <Text as="span">{cabinName}</Text>
                  </div>
                  <Col>
                    <PrimaryText as="span">{guestName}</PrimaryText>
                    <Text as="span">{email}</Text>
                  </Col>
                  <Col>
                    <PrimaryText as="span">
                      {isToday(new Date(startDate))
                        ? "Today"
                        : formatDistanceFromNow(startDate)}
                      &rarr; {nightsNum} night stay
                    </PrimaryText>
                    <Text as="span">
                      {format(new Date(startDate), "MMM dd yyyy")} &mdash;
                      {format(new Date(endDate), "MMM dd yyyy")}
                    </Text>
                  </Col>
                  <div>
                    <BookingStatus $status={status}>
                      <span></span>
                      {status === "unconfirmed"
                        ? "unconfirmed"
                        : status === "checked-in"
                          ? "checked in"
                          : status === "checked-out"
                            ? "checked out"
                            : ""}
                    </BookingStatus>
                  </div>
                  <div>
                    <Text
                      as="span"
                      style={{
                        fontWeight: "bold",
                      }}
                    >
                      {formatCurrency(totalPrice)}
                    </Text>
                  </div>
                  <BookingsMenu id={id} status={status} />
                </Table.TableRow>
              );
            }}
          />
        )}
      </Table>
    </Menus>
  );
}

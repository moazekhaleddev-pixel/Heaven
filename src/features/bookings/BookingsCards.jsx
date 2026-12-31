import CardList from "../../ui/CardList";
import Text from "../../ui/Text";
import { format, isToday } from "date-fns";
import { formatCurrency, formatDistanceFromNow } from "../../utils/helpers";
import { BookingStatus } from "../../ui/BookingStatus";
import BookingsCardSkeleton from "./BookingsCardSkeleton";
import { useGetBookings } from "../../hooks/useGetBookings";
import ErrorState from "../../ui/ErrorState";
import Menus from "../../ui/Menus";
import BookingsEmptyState from "./BookingsEmptyState";
import BookingsMenu from "../../ui/BookingsMenu";

export default function BookingsCards() {
  const {
    data: { bookings, count },
    isLoading,
    error,
  } = useGetBookings();
  if (isLoading) return <BookingsCardSkeleton />;
  if (error)
    return <ErrorState variant="plain" title="Couldn't load bookings" message={error.message} />;
  if (!bookings || bookings?.length === 0)
    return <BookingsEmptyState count={count} />;
  return (
    <Menus>
      <CardList
        style={{
          marginTop: "2rem",
        }}
      >
        {bookings?.map(
          ({
            id,
            start_date: startDate,
            end_date: endDate,
            nights_num: nightsNum,
            total_price: totalPrice,
            status,
            cabin: { name: cabinName },
            guest: { name: guestName, email },
          }) => (
            <CardList.Card key={id}>
              <CardList.Row>
                <Text as="span" color="var(--text-primary)">
                  {cabinName}
                </Text>
                <BookingsMenu id={id} status={status} />
              </CardList.Row>

              <CardList.Group>
                <Text as="span" color="var(--text-primary)">
                  {guestName}
                </Text>
                <Text as="span">{email}</Text>
              </CardList.Group>

              <CardList.Group>
                <Text as="span" color="var(--text-primary)">
                  {isToday(new Date(startDate))
                    ? "Today"
                    : formatDistanceFromNow(startDate)}
                  &rarr; {nightsNum} night stay
                </Text>
                <Text as="span">
                  {format(new Date(startDate), "MMM dd yyyy")} &mdash;
                  {format(new Date(endDate), "MMM dd yyyy")}
                </Text>
              </CardList.Group>

              <CardList.Row>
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
                <Text as="span" fontWeight="bold">
                  {formatCurrency(totalPrice)}
                </Text>
              </CardList.Row>
            </CardList.Card>
          ),
        )}
      </CardList>
    </Menus>
  );
}

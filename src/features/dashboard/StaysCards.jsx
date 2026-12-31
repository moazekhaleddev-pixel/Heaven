import { format, isToday, isValid, parseISO } from "date-fns";
import styled from "styled-components";
import CardList from "../../ui/CardList";
import Menus from "../../ui/Menus";
import { BookingStatus } from "../../ui/BookingStatus";
import EmptyState from "../../ui/EmptyState";
import Text from "../../ui/Text";
import { formatCurrency, formatDistanceFromNow } from "../../utils/helpers";
import BookingsMenu from "../../ui/BookingsMenu";
import StayGuestFlag from "./StayGuestFlag";

const GuestName = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-1);
  min-width: 0;
`;

function getStayDates(startDate, endDate, nights) {
  const start = typeof startDate === "string" ? parseISO(startDate) : null;
  const end = typeof endDate === "string" ? parseISO(endDate) : null;
  if (!isValid(start) || !isValid(end)) return { duration: "—" };

  return {
    duration: `${isToday(start) ? "Today" : formatDistanceFromNow(startDate)} → ${nights} night stay`,
    range: `${format(start, "MMM dd yyyy")} — ${format(end, "MMM dd yyyy")}`,
  };
}

export default function StaysCards({ todaysStays }) {
  if (!todaysStays?.length) {
    return (
      <EmptyState
        variant="plain"
        title="No activity today"
        message="No check-ins or check-outs are scheduled for today."
      />
    );
  }

  return (
    <Menus>
      <CardList>
        {todaysStays.map(({ id, cabins, guests, start_date, end_date, nights_num, status, total_price }) => {
          const dates = getStayDates(start_date, end_date, nights_num);

          return (
            <CardList.Card key={id}>
              <CardList.Row>
                <Text as="span" color="var(--text-primary)">{cabins?.name ?? "—"}</Text>
                <BookingsMenu id={id} status={status} />
              </CardList.Row>
              <CardList.Group>
                <GuestName>
                  {guests?.country_flag && <StayGuestFlag src={guests.country_flag} alt="" />}
                  <Text as="span" color="var(--text-primary)">{guests?.full_name ?? "—"}</Text>
                </GuestName>
                {guests?.email && <Text as="span">{guests.email}</Text>}
              </CardList.Group>
              <CardList.Group>
                <Text as="span" color="var(--text-primary)">{dates.duration}</Text>
                {dates.range && <Text as="span">{dates.range}</Text>}
              </CardList.Group>
              <CardList.Row>
                <BookingStatus $status={status}>
                  <span />
                  {status === "unconfirmed" ? "unconfirmed" : status === "checked-in" ? "checked in" : status === "checked-out" ? "checked out" : ""}
                </BookingStatus>
                <Text as="span" fontWeight="var(--weight-bold)">{formatCurrency(total_price)}</Text>
              </CardList.Row>
            </CardList.Card>
          );
        })}
      </CardList>
    </Menus>
  );
}

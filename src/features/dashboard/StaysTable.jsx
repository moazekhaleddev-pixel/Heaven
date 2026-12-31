import { format, isToday, isValid, parseISO } from "date-fns";
import styled from "styled-components";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { BookingStatus } from "../../ui/BookingStatus";
import EmptyState from "../../ui/EmptyState";
import Text from "../../ui/Text";
import { formatCurrency, formatDistanceFromNow } from "../../utils/helpers";
import BookingsMenu from "../../ui/BookingsMenu";
import StayGuestFlag from "./StayGuestFlag";

const tableConfig = {
  grid: "3.6rem minmax(0, 1.6fr) minmax(0, 1.8fr) 10.8rem 7.2rem 3.2rem",
  minWidth: "46rem",
  columns: ["Cabin", "Guest", "Dates", "Status", "Amount", ""],
};

const Cell = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const PrimaryText = styled(Text)`
  color: var(--text-primary);
  font-weight: var(--weight-semibold);
`;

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

export default function StaysTable({ todaysStays }) {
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
      <Table grid={tableConfig.grid} minWidth={tableConfig.minWidth} embedded>
        <Table.TableHeader>
          {tableConfig.columns.map((column) => (
            <div key={column || "menu"} role={column ? "columnheader" : undefined}>
              {column}
            </div>
          ))}
        </Table.TableHeader>
        <Table.TableBody
          data={todaysStays}
          render={({ id, cabins, guests, start_date, end_date, nights_num, status, total_price }) => {
            const dates = getStayDates(start_date, end_date, nights_num);

            return (
            <Table.TableRow key={id}>
              <Text as="span">{cabins?.name ?? "—"}</Text>
              <Cell>
                <GuestName>
                  {guests?.country_flag && <StayGuestFlag src={guests.country_flag} alt="" />}
                  <PrimaryText as="span">
                    {guests?.full_name ?? "—"}
                  </PrimaryText>
                </GuestName>
                {guests?.email && <Text as="span">{guests.email}</Text>}
              </Cell>
              <Cell>
                <PrimaryText as="span">{dates.duration}</PrimaryText>
                {dates.range && <Text as="span">{dates.range}</Text>}
              </Cell>
              <BookingStatus $status={status}>
                <span />
                {status === "unconfirmed" ? "unconfirmed" : status === "checked-in" ? "checked in" : status === "checked-out" ? "checked out" : ""}
              </BookingStatus>
              <Text as="span" fontWeight="var(--weight-bold)">
                {formatCurrency(total_price)}
              </Text>
              <BookingsMenu id={id} status={status} />
            </Table.TableRow>
            );
          }}
        />
      </Table>
    </Menus>
  );
}

StaysTable.config = tableConfig;

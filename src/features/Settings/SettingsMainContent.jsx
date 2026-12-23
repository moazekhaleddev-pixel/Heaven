import { Coffee, MoonIcon, Users } from "lucide-react";
import SettingsRulesList from "./SettingsRulesList";
import { formatCurrency } from "../../utils/helpers";
import styled from "styled-components";
import Rule from "./Rule";
import { useSettings } from "../../hooks/useSettings";
import SettingsSkeleton from "./SettingsSkeleton";
import ErrorState from "../../ui/ErrorState";
const StyledSettingsMainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
`;
export default function SettingsMainContent() {
  const { settings, isLoading, error } = useSettings();
  const {
    min_booking_length: minBookingLength,
    max_booking_length: maxBookingLenth,
    max_guests_per_booking: maxGuestsPerBooking,
    breakfast_price: breakfastPrice,
  } = settings || {};
  if (isLoading) return <SettingsSkeleton />;
  if (error) return <ErrorState message={error.message} />;
  return (
    <StyledSettingsMainContent>
      <SettingsRulesList
        head="Booking rules"
        p="Shortest stay a guest can book."
      >
        <Rule
          valueTitle="nights"
          msg="Shortest stay a guest can book."
          title="Minimum booking length"
          value={minBookingLength}
        >
          <MoonIcon color="var(--brand)" />
        </Rule>
        <Rule
          valueTitle="nights"
          msg="Longest stay a guest can book."
          title="Maximum booking length"
          value={maxBookingLenth}
        >
          <MoonIcon color="var(--brand)" />
        </Rule>
        <Rule
          valueTitle="guest"
          title="Maximum guests per booking"
          msg="Applies on top of each cabin’s own capacity."
          value={maxGuestsPerBooking}
        >
          <Users color="var(--brand)" />
        </Rule>
      </SettingsRulesList>

      <SettingsRulesList head="Extras" p="Optional services guests can add.">
        <Rule
          valueTitle="guest"
          msg="Price per guest, per day."
          title="Breakfast price"
          value={!breakfastPrice ? null : formatCurrency(breakfastPrice)}
        >
          <Coffee color="var(--brand)" />
        </Rule>
      </SettingsRulesList>
    </StyledSettingsMainContent>
  );
}

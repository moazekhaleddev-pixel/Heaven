import styled from "styled-components";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import { useSettings } from "../../hooks/useSettings";
import { formatCurrency } from "../../utils/helpers";
const StyledBookingInvoice = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: var(--space-6);
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  margin-top: 10px;
  @media (min-width: 950px) {
    margin: 0;
  }
`;
const Ul = styled.ul`
  & > li:not(:last-child) {
    border-bottom: var(--border);
  }
`;
const Li = styled.li`
  padding: var(--space-2) 0;
`;
const Row = styled.div`
  display: flex;
  justify-content: space-between;
`;

export default function BookingInvoice({ invoiceDetails }) {
  const { settings: breakFastPrice } = useSettings({
    select: (data) => {
      return data.breakfast_price;
    },
  });
  const {
    cabinPrice,
    cabinName,
    totalPrice,
    extraPrice,
    guestsNum,
    hasBreakFast,
    nightsNum,
  } = invoiceDetails;
  return (
    <StyledBookingInvoice>
      <Heading as="h3" fontSize="var(--text-xl)" color="var(--text-primary)">
        PRICING BREAKDOWN
      </Heading>
      <Ul>
        <Li>
          <Row>
            <Text
              as="span"
              fontSize="var(--text-lg)"
              color="var(--text-primary)"
            >
              Cabin Price
            </Text>
            <Text
              as="span"
              fontSize="var(--text-lg)"
              color="var(--text-primary)"
            >
              {formatCurrency(cabinPrice)}
            </Text>
          </Row>
          <Text as="span" fontSize="var(--text-sm)">
            ({nightsNum} nights • Cabin {cabinName})
          </Text>
        </Li>
        {hasBreakFast && (
          <Li>
            <Row>
              <Text
                as="span"
                fontSize="var(--text-lg)"
                color="var(--text-primary)"
              >
                Extra Price
              </Text>
              <Text
                as="span"
                fontSize="var(--text-lg)"
                color="var(--text-primary)"
              >
                {formatCurrency(extraPrice)}
              </Text>
            </Row>
            <Text as="span" fontSize="var(--text-sm)">
              (Breakfast • {guestsNum} guests × {nightsNum} nights ×
              {formatCurrency(breakFastPrice)})
            </Text>
          </Li>
        )}
        <Li>
          <Row>
            <Text
              as="span"
              fontWeight="bold"
              fontSize="var(--text-2xl)"
              color="var(--green-500)"
            >
              Total Price
            </Text>
            <Text
              as="span"
              fontWeight="bold"
              fontSize="var(--text-2xl)"
              color="var(--green-500)"
            >
              {formatCurrency(totalPrice)}
            </Text>
          </Row>
        </Li>
      </Ul>
    </StyledBookingInvoice>
  );
}

import styled, { css } from "styled-components";
import Heading from "../../ui/Heading";
import { DetailsCard } from "./DetailsCard";
import { Row } from "../../ui/Row";
import { Col } from "../../ui/Col";
import { PrimaryText, SecoundaryText } from "./DetailsText";
import { Check, X } from "lucide-react";
const StyledPaymentInfo = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  & > div {
    flex: 1 1 30rem;
  }
`;
const StyledRow = styled(Row)`
  justify-content: space-between;
`;
const Padge = styled.span`
  display: inline-block;
  padding: var(--space-2) var(--space-4);
  border: 1px solid;
  border-radius: var(--radius-full);
  ${({ $type }) =>
    $type === "succes"
      ? css`
          background-color: var(--success-soft);
          border-color: var(--success);
        `
      : css`
          background-color: var(--sale-soft);
          border-color: var(--sale);
        `}
  display:flex;
  align-items: center;
  gap: var(--space-1);
`;
export default function PaymentDetails({ paymentDetails }) {
  const { hasBreakfast, isPaid } = paymentDetails;
  return (
    <DetailsCard>
      <Heading as="h3" fontSize="var(--text-xl)" color="var(--text-primary)">
        Guest info
      </Heading>
      <StyledPaymentInfo>
        <StyledRow>
          <Col>
            <PrimaryText>Breakfast</PrimaryText>
            <SecoundaryText>Included in this stay</SecoundaryText>
          </Col>
          <Padge $type={hasBreakfast ? "succes" : "warning"}>
            {hasBreakfast ? (
              <>
                <Check size={15} />
                <span>Yes</span>
              </>
            ) : (
              <>
                <X size={15} />
                <span>No</span>
              </>
            )}
          </Padge>
        </StyledRow>
        <StyledRow>
          <Col>
            <PrimaryText>Payment</PrimaryText>
            <SecoundaryText>To be paid at the property</SecoundaryText>
          </Col>
          <Padge $type={isPaid ? "succes" : "warning"}>
            {isPaid ? (
              <>
                <Check size={15} />
                <span>Paid</span>
              </>
            ) : (
              <>
                <X size={15} />
                <span>Unpaid</span>
              </>
            )}
          </Padge>
        </StyledRow>
      </StyledPaymentInfo>
    </DetailsCard>
  );
}

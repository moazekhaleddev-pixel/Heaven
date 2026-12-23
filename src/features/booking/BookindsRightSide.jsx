import styled from "styled-components";
import BookingInvoice from "./BookingInvoice";
import DetailsBtns from "./DetailsBtns";
const StyledBookindsRightSide = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export default function BookindsRightSide({ invoiceDetails, status, id }) {
  return (
    <StyledBookindsRightSide>
      <BookingInvoice invoiceDetails={invoiceDetails} />
      <DetailsBtns status={status} id={id} />
    </StyledBookindsRightSide>
  );
}

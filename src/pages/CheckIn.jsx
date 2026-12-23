import { useParams } from "react-router-dom";
import CheckInBooking from "../features/check-in/CheckInBooking";

export default function CheckIn() {
  const params = useParams;
  const {bookingId} = params
  return <CheckInBooking key={bookingId} />;
}

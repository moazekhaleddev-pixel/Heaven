import styled from "styled-components";

const statusStyles = {
  unconfirmed: {
    bg: "var(--info-soft)",
    text: "var(--info)",
  },
  "checked-in": {
    bg: "var(--success-soft)",
    text: "var(--success)",
  },
  "checked-out": {
    bg: "var(--green-500)",
    text: "#e8f0ea",
  },
};

export const BookingStatus = styled.div`
  width: fit-content;

  text-transform: uppercase;
  font-size: ${({ $fontSize }) => {
    return $fontSize ? $fontSize : "var(--text-md)";
  }};
  font-weight: var(--weight-bold);

  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-full);

  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);

  color: ${({ $status }) =>
    statusStyles[$status]?.text || "var(--text-primary)"};
  background-color: ${({ $status }) =>
    statusStyles[$status]?.bg || "var(--bg-surface)"};

  & > span {
    display: block;
    height: var(--space-2);
    width: var(--space-2);
    border-radius: var(--radius-full);
    background-color: ${({ $status }) =>
      statusStyles[$status]?.text || "var(--text-primary)"};
  }
`;

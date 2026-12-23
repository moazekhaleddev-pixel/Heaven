import styled from "styled-components";

export const StyledProfileHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--space-5);
  padding: var(--space-5) var(--space-6);
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: var(--space-3);
  }
`;

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-width: 0;

  @media (max-width: 600px) {
    align-items: center;
    width: 100%;
  }
`;

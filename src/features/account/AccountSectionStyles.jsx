import styled from "styled-components";
import { StyledInput } from "../../ui/Input";

export const SectionCard = styled.section`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: var(--space-8);
  padding: var(--space-6);
  background-color: var(--bg-surface);
  border: var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);

  @media (max-width: 600px) {
    flex-direction: column;
    gap: var(--space-5);
  }
`;

export const SectionIntro = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
`;

export const FormSection = styled.div`
  flex: 2;
  width: 100%;
  min-width: 0;
`;

export const EditableInput = styled(StyledInput)`
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

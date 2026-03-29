import styled from "styled-components";

const StyledSidePanelContainer = styled.aside`
  width: var(--sidebar-width);
  padding: var(--space-lg) var(--space-md);
  background: var(--color-white);
  border-right: 1px solid var(--color-silver);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);

  @media (max-width: 768px) {
    display: none;
  }
`;

const StyledSidePanelLink = styled.span`
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  color: var(--color-slate);
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover {
    background: var(--color-silver);
    color: var(--color-charcoal);
  }
`;

export { StyledSidePanelContainer, StyledSidePanelLink };

import styled from "styled-components";

const StyledDashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
`;

const StyledDashboardTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-charcoal);
`;

const StyledDashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: var(--space-md);
`;

export { StyledDashboardContainer, StyledDashboardTitle, StyledDashboardGrid };

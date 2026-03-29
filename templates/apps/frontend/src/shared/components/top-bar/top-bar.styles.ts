import styled from "styled-components";

const StyledTopBarContainer = styled.nav`
  display: flex;
  align-items: center;
  padding: 0 var(--space-lg);
  background: var(--color-charcoal);
  height: var(--navbar-height);
`;

const StyledTopBarTitle = styled.span`
  color: var(--color-white);
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.01em;
`;

export { StyledTopBarContainer, StyledTopBarTitle };

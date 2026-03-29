import styled from "styled-components";

const StyledBottomBarContainer = styled.footer`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 var(--space-lg);
  border-top: 1px solid var(--color-silver);
  height: var(--footer-height);
`;

const StyledBottomBarText = styled.span`
  font-size: 0.75rem;
  color: var(--color-slate);
`;

export { StyledBottomBarContainer, StyledBottomBarText };

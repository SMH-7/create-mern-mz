import styled from "styled-components";

const StyledAppShellWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const StyledAppShellBody = styled.div`
  display: flex;
  flex: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const StyledAppShellContent = styled.main`
  width: var(--content-width);
  padding: var(--space-lg);
  background: var(--color-surface);

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export { StyledAppShellWrapper, StyledAppShellBody, StyledAppShellContent };

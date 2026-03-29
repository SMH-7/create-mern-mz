import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0%, 100% { background-color: var(--skeleton-base); }
  50% { background-color: var(--skeleton-shine); }
`;

const StyledSkeleton = styled.div<{ width: string; height: string }>`
  width: ${({ width }) => width};
  height: ${({ height }) => height};
  border-radius: var(--radius-md);
  animation: ${pulse} var(--skeleton-duration) ease-in-out infinite;
`;

export { StyledSkeleton };

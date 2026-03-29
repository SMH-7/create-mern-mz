import styled from "styled-components";

const StyledWeatherCardContainer = styled.div`
  background: var(--color-white);
  border-radius: var(--radius-md);
  padding: var(--space-lg);
  border: 1px solid var(--color-silver);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: var(--shadow-md);
  }
`;

const StyledWeatherCardCity = styled.span`
  font-weight: 600;
  font-size: 1.125rem;
  text-transform: capitalize;
  color: var(--color-charcoal);
`;

const StyledWeatherCardTemperature = styled.span`
  font-size: 2rem;
  font-weight: 300;
  color: var(--color-cyan);
`;

const StyledWeatherCardDescription = styled.span`
  color: var(--color-slate);
  font-size: 0.875rem;
  text-transform: capitalize;
`;

export {
  StyledWeatherCardContainer,
  StyledWeatherCardCity,
  StyledWeatherCardTemperature,
  StyledWeatherCardDescription,
};

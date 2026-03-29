import {
  StyledWeatherCardContainer,
  StyledWeatherCardCity,
  StyledWeatherCardTemperature,
  StyledWeatherCardDescription,
} from "@frontend/modules/weather/components/weather-card/weather-card.styles";
import { formatTemperature } from "@frontend/modules/weather/weather.utils";

interface WeatherCardProps {
  city: string;
  temperature: number;
  description: string;
}

const WeatherCard = ({ city, temperature, description }: WeatherCardProps) => (
  <StyledWeatherCardContainer>
    <StyledWeatherCardCity>{city}</StyledWeatherCardCity>
    <StyledWeatherCardTemperature>
      {formatTemperature(temperature)}
    </StyledWeatherCardTemperature>
    <StyledWeatherCardDescription>{description}</StyledWeatherCardDescription>
  </StyledWeatherCardContainer>
);

export { WeatherCard };
export type { WeatherCardProps };

import {
  StyledDashboardContainer,
  StyledDashboardTitle,
  StyledDashboardGrid,
} from "@frontend/modules/weather/weather.page.styles";
import { WeatherCard } from "@frontend/modules/weather/components/weather-card/weather-card";
import { Skeleton } from "@frontend/shared/components/skeleton/skeleton";
import { useWeather } from "@frontend/modules/weather/hooks/use-weather";
import { useWeatherTexts } from "@frontend/shared/i18n/hooks";

const WeatherPage = () => {
  const { weather, isLoading, error } = useWeather();
  const weatherTexts = useWeatherTexts();

  if (error) return <p>{weatherTexts.error}</p>;

  return (
    <StyledDashboardContainer>
      <StyledDashboardTitle>{weatherTexts.title}</StyledDashboardTitle>
      <StyledDashboardGrid>
        {isLoading ? (
          <Skeleton width="100%" height="140px" />
        ) : (
          weather.map((item) => (
            <WeatherCard
              key={item.id}
              city={item.city}
              temperature={item.temperature}
              description={item.description}
            />
          ))
        )}
      </StyledDashboardGrid>
    </StyledDashboardContainer>
  );
};

export { WeatherPage };

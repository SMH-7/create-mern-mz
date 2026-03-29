import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { WeatherCard } from "@frontend/modules/weather/components/weather-card/weather-card";
import type { WeatherCardProps } from "@frontend/modules/weather/components/weather-card/weather-card";
import { formatTemperature } from "@frontend/modules/weather/weather.utils";

// Factory: sensible defaults, override any prop per test
const createWeatherCardProps = (
  overrides?: Partial<WeatherCardProps>,
): WeatherCardProps => ({
  city: "London",
  temperature: 22,
  description: "sunny",
  ...overrides,
});

describe("WeatherCard", () => {
  it("renders city name", () => {
    render(<WeatherCard {...createWeatherCardProps()} />);
    expect(screen.getByText("London")).toBeInTheDocument();
  });

  it("renders formatted temperature", () => {
    render(<WeatherCard {...createWeatherCardProps({ temperature: 35 })} />);
    expect(screen.getByText(formatTemperature(35))).toBeInTheDocument();
  });

  it("renders description", () => {
    render(<WeatherCard {...createWeatherCardProps({ description: "cloudy" })} />);
    expect(screen.getByText("cloudy")).toBeInTheDocument();
  });
});

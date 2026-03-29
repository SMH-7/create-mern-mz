import { describe, it, expect } from "vitest";
import { formatTemperature } from "@frontend/modules/weather/weather.utils";

describe("formatTemperature", () => {
  it.each([
    [25, "25°C"],
    [-5, "-5°C"],
    [0, "0°C"],
    [18.5, "18.5°C"],
  ])("formats %s as %s", (input, expected) => {
    expect(formatTemperature(input)).toBe(expected);
  });
});

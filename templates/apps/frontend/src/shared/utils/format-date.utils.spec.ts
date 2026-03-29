import { describe, it, expect } from "vitest";
import { formatDateUTC } from "@frontend/shared/utils/format-date.utils";

describe("formatDateUTC", () => {
  it("formats date to YYYY-MM-DD", () => {
    expect(formatDateUTC(new Date("2024-06-15T12:00:00Z"))).toBe("2024-06-15");
  });
});

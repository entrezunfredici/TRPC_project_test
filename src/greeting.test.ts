import { describe, expect, it } from "vitest";
import { makeGreeting } from "./greeting";

describe("makeGreeting", () => {
  it("returns a greeting with the provided name", () => {
    expect(makeGreeting("tRPC")).toBe("Bonjour, tRPC!");
  });

  it("handles blank names", () => {
    expect(makeGreeting("   ")).toBe("Bonjour!");
  });
});

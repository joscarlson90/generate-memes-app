import { describe, test, expect } from "vitest";
import { getMemes } from "../src/js/api.js";

describe("API-test", () => {
  test("should get memes from API-key", async () => {
    const allMemes = await getMemes();

    expect(allMemes.length).toBeGreaterThan(0);
  });
});

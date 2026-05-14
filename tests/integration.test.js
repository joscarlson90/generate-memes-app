import { describe, test, expect } from "vitest";
import { getMemes } from "../src/js/api.js";

describe("getMemes", () => {
  test("should fetch memes from API", async () => {
    const allMemes = await getMemes();

    expect(allMemes[0]).toHaveProperty("title");
  });
});

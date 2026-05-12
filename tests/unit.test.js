// vitest
// minst två js-funktioner, ex randomindex och favorites?
import { describe, test, expect } from "vitest";
import { addFavorite } from "../src/js/favorites-utils.js";

describe("Add Favorite Test", () => {
  test("should save favorite-meme", async () => {
    const myFavorites = [];

    const memeTitle = {
      title: "Hahaha",
    };

    const result = addFavorite(memeTitle, myFavorites);

    expect(result.length).toBe(1);
  });
});

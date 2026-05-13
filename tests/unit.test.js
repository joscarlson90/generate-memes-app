import { describe, test, expect } from "vitest";
import { addFavorite, removeFavorite } from "../src/js/favorites-utils.js";

describe("Favorite utility tests", () => {
  test("should save favorite-meme", () => {
    const myFavorites = [];

    const memeTitle = {
      title: "Hahaha",
    };

    const result = addFavorite(memeTitle, myFavorites);

    expect(result.length).toBe(1);
    expect(result[0].title).toBe("Hahaha");
  });

  test("should remove favorite meme", () => {
    const myFavorites = [{ title: "Meme 1" }, { title: "Meme 2" }];

    const result = removeFavorite(myFavorites, 0);

    expect(result.length).toBe(1);
    expect(result[0].title).toBe("Meme 2");
  });
});

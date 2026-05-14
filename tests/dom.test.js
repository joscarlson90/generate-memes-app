/**
 * @vitest-environment jsdom
 */
import { describe, test, expect } from "vitest";
import { showMemes } from "../src/js/ui.js";

describe("showMemes", () => {
  test("should render a meme title and image", () => {
    document.body.innerHTML = `<div id="container"</div>`;

    const meme = {
      title: "Hahaha",
      images: {
        original: {
          url: "test.gif",
        },
      },
    };
    showMemes(meme);

    const title = document.querySelector("h2");
    const image = document.querySelector("img");

    expect(title.textContent).toBe("Hahaha");
    expect(image.src).toContain("test.gif");
  });
});

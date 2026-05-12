/**
 * @vitest-environment jsdom
 */
import { describe, test, expect } from "vitest";
import { showMemes } from "../src/js/ui.js";

describe("Change DOM-test", () => {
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

    expect(document.body.innerHTML).toContain("Hahaha");
  });
});

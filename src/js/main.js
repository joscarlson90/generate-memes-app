import { getMemes } from "./api.js";
import { showMemes } from "./ui.js";

const button = document.getElementById("generate-button");

button.addEventListener("click", async () => {
  const memes = await getMemes();

  const randomIndex = Math.floor(Math.random() * memes.length);

  const meme = memes[randomIndex];

  showMemes(meme);
});

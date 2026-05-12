import { getMemes } from "./api.js";
import { showMemes } from "./ui.js";

const button = document.getElementById("generate-button");
const saveButton = document.getElementById("save-meme-button");
const favoritePage = document.getElementById("favorite-page-btn");
let currentMeme = null;

button.addEventListener("click", async () => {
  const memes = await getMemes();
  const chosenMeme = Math.floor(Math.random() * memes.length);
  const meme = memes[chosenMeme];
  currentMeme = meme;

  showMemes(meme);
  favoritePage.classList.remove("hidden");
  saveButton.style.display = "block";
});

saveButton.addEventListener("click", () => {
  if (!currentMeme) return;

  const favoriteMemes = JSON.parse(localStorage.getItem("favoriteMemes")) || [];

  favoriteMemes.push(currentMeme);

  localStorage.setItem("favoriteMemes", JSON.stringify(favoriteMemes));

  saveButton.innerHTML = "Saved ♥";
  setTimeout(() => {
    saveButton.innerHTML = "Save ♡";
  }, 1500);
});

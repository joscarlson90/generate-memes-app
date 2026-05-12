import { removeFavorites } from "./favorites-utils.js";

const container = document.getElementById("fav-container");
const favoriteMemes = JSON.parse(localStorage.getItem("favoriteMemes")) || [];

favoriteMemes.forEach((meme, index) => {
  container.innerHTML += `
    <div class="collected-meme">
    <h2 class="meme-title">${meme.title}</h2>
    
    <img src="${meme.images.original.url}" class="meme-img" width="400"/>

    <button class="delete-button" data-index="${index}">Not funny anymore ✘</button>
    </div>
    `;
});

const deleteMemes = document.querySelectorAll(".delete-button");
deleteMemes.forEach((button) => {
  button.addEventListener("click", () => {
    const index = button.dataset.index;
    removeFavorites(favoriteMemes, index);

    localStorage.setItem("favoriteMemes", JSON.stringify(favoriteMemes));
    location.reload();
  });
});

import { showMemes } from "./ui";

const container = document.getElementById("fav-container");

const favoriteMemes = JSON.parse(localStorage.getItem("favoriteMemes")) || [];

favoriteMemes.forEach((meme) => {
  container.innerHTML += `
    <div class="collected-meme">
    <h2 class="meme-title">${meme.title}</h2>
    
    <img src="${meme.images.original.url}" class="meme-img" width="400"/>
    </div>
    `;
});

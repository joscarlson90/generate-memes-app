// visar memes
export function showMemes(meme) {
  const container = document.getElementById("container");

  container.innerHTML = `
  <h2>${meme.title}</h2>
  <img
  src="${meme.images.original.url}" alt="${meme.title}"
  width="350"
  />
  `;
}

export function removeFavorites(array, index) {
  array.splice(index, 1);
  return array;
}

export function addFavorite(meme, myFavorites) {
  myFavorites.push(meme);
  return myFavorites;
}

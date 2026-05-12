// hämtar api
const API_KEY = "UO7oFEo86VQDwAvjQaDgNdbil3rE6Fze";

export async function getMemes() {
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/trending?api_key=${API_KEY}&limit=25`,
  );

  const data = await response.json();

  return data.data;
}

const API_KEY = "Npc6n66cm7jDB5fI6w5gr1oVmU2Vbr5RuTa4H5ux";
const BASE_URL = "https://api.nal.usda.gov/fdc/v1";
export async function searchProducts(query) {
  const response = await fetch(
    `${BASE_URL}/foods/search?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await response.json();
  return data.foods;
}
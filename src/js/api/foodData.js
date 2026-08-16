const BASE_URL = "https://world.openfoodfacts.org";
const PRODUCT_FIELDS = [
  "code",
  "product_name",
  "brands",
  "image_front_url",
  "nutriments",
  "nutriscore_grade",
  "nova_group",
  "quantity",
  "countries",
  "ingredients_text",
].join(",");
export async function searchFood(query) {
  const params = new URLSearchParams({
    search_terms: query,
    search_simple: "1",
    action: "process",
    json: "1",
    page_size: "25",
    fields: PRODUCT_FIELDS,
  });
  const response = await fetch(
    `${BASE_URL}/cgi/search.pl?${params.toString()}`,
  );
  if (!response.ok) {
    throw new Error(`Food API Error: ${response.status}`);
  }
  const data = await response.json();
  return data.products || [];
}
export async function getFoodByBarcode(barcode) {
  const response = await fetch(
    `${BASE_URL}/product/${encodeURIComponent(
      barcode,
    )}.json?fields=code,product_name,brands,image_front_url,nutriments,nutriscore_grade,nova_group,quantity,countries`,
  );
  if (!response.ok) {
    throw new Error(`Product API Error: ${response.status}`);
  }
  const data = await response.json();
  if (data.status === 0 || !data.product) {
    return [];
  }
  return [data.product];
}
export async function getFoodsByCategory(category) {
  const response = await fetch(
    `${BASE_URL}/search?categories_tags_en=${encodeURIComponent(
      category,
    )}&page_size=25&fields=code,product_name,brands,image_front_url,nutriments,nutriscore_grade,nova_group,quantity,countries`,
  );
  if (!response.ok) {
    throw new Error(`Category API Error: ${response.status}`);
  }
  const data = await response.json();
  return data.products || [];
}

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";
export async function getMeals() {
  const response = await fetch(`${BASE_URL}/search.php?s=`);
  if (!response.ok) {
    throw new Error("Failed to fetch meals");
  }
  const data = await response.json();
  return data.meals || [];
}
export async function getCategories() {
  const response = await fetch(`${BASE_URL}/categories.php`);
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  const data = await response.json();
  return data.categories || [];
}
export async function getMealsByCategory(category) {
  const response = await fetch(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch meals by category");
  }
  const data = await response.json();
  return data.meals || [];
}
export async function getMealsByArea(area) {
  const response = await fetch(
    `${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch meals by area");
  }
  const data = await response.json();
  return data.meals || [];
}
export async function getAreas() {
  const response = await fetch(`${BASE_URL}/list.php?a=list`);

  if (!response.ok) {
    throw new Error("Failed to fetch areas");
  }

  const data = await response.json();

  return data.meals || [];
}
export async function searchMeals(query) {
  const response = await fetch(
    `${BASE_URL}/search.php?s=${encodeURIComponent(query)}`
  );
  if (!response.ok) {
    throw new Error("Failed to search meals");
  }
  const data = await response.json();
  return data.meals || [];
}
export async function getMealById(id) {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch meal details");
  }
  const data = await response.json();
  return data.meals?.[0] || null;
}

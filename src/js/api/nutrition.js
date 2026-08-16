const NUTRITION_API_URL =
  "https://nutriplan-api.vercel.app/api/nutrition/analyze";
const API_KEY = "uG7SZ2oNkEJLLcnfa92A8O4QNZDg0a5qrTzosUSY";
export async function analyzeNutrition(recipeName, ingredients) {
  const response = await fetch(NUTRITION_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
    },
    body: JSON.stringify({
      recipeName,
      ingredients,
    }),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.error?.message || `Nutrition API Error: ${response.status}`
    );
  }
  const data = await response.json();
  return data.data;
}
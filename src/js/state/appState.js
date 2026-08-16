const STORAGE_KEY = "nutriplan-food-log";
const savedFoodLog = localStorage.getItem(STORAGE_KEY);
export const appState = {
  currentPage: "meals",
  meals: [],
  categories: [],
  areas: [],
  currentMeal: null,
  products: [],
  currentProduct: null,
  foodLog: savedFoodLog ? JSON.parse(savedFoodLog) : [],
  searchQuery: "",
  selectedCategory: "",
  selectedArea: "",
  selectedProductGrade: "",
};
export function setCurrentPage(page) {
  appState.currentPage = page;
}
export function setMeals(meals) {
  appState.meals = meals;
}
export function setCategories(categories) {
  appState.categories = categories;
}
export function setAreas(areas) {
  appState.areas = areas;
}
export function setCurrentMeal(meal) {
  appState.currentMeal = meal;
}
export function setProducts(products) {
  appState.products = products;
}
export function setCurrentProduct(product) {
  appState.currentProduct = product;
}
export function setSearchQuery(query) {
  appState.searchQuery = query;
}
export function setSelectedCategory(category) {
  appState.selectedCategory = category;
}
export function setSelectedArea(area) {
  appState.selectedArea = area;
}
export function setSelectedProductGrade(grade) {
  appState.selectedProductGrade = grade;
}
export function addToFoodLog(item) {
  appState.foodLog.push({
    ...item,
    loggedAt: new Date().toISOString(),
  });
  saveFoodLog();
}
export function removeFromFoodLog(index) {
  appState.foodLog.splice(index, 1);
  saveFoodLog();
}
export function clearFoodLog() {
  appState.foodLog = [];
  saveFoodLog();
}
function saveFoodLog() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.foodLog));
}
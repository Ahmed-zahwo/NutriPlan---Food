import {
  getMeals,
  getCategories,
  searchMeals,
  getMealsByCategory,
  getMealById,
  getMealsByArea,
  getAreas,
} from "./api/mealdb.js";
import {
  searchFood,
  getFoodByBarcode,
  getFoodsByCategory,
} from "./api/foodData.js";
import {
  appState,
  setCurrentPage,
  setMeals,
  setCategories,
  setCurrentMeal,
  setSearchQuery,
  setSelectedCategory,
  setProducts,
  addToFoodLog,
  removeFromFoodLog,
  clearFoodLog,
} from "./state/appState.js";
import {
  renderCategories,
  renderMeals,
  renderMealDetails,
  renderProducts,
  renderFoodLog,
  renderAreas,
  renderWeeklyOverview,
  renderWeeklyStats,
} from "./ui/components.js";
const loadingOverlay = document.getElementById("app-loading-overlay");
const categoriesGrid = document.getElementById("categories-grid");
const cuisinesContainer = document.getElementById("cuisines-container");
const recipesGrid = document.getElementById("recipes-grid");
const recipesCount = document.getElementById("recipes-count");
const searchInput = document.getElementById("search-input");
const mealDetailsSection = document.getElementById("meal-details");
const mealsSections = [
  document.getElementById("search-filters-section"),
  document.getElementById("meal-categories-section"),
  document.getElementById("all-recipes-section"),
];
const productsSection = document.getElementById("products-section");
const foodlogSection = document.getElementById("foodlog-section");
const productSearchInput = document.getElementById("product-search-input");
const searchProductBtn = document.getElementById("search-product-btn");
const barcodeInput = document.getElementById("barcode-input");
const lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
const productsGrid = document.getElementById("products-grid");
const productsCount = document.getElementById("products-count");
const productCategoryButtons = document.querySelectorAll(
  ".product-category-btn",
);
const nutriScoreFilters = document.querySelectorAll(".nutri-score-filter");
const loggedItemsList = document.getElementById("logged-items-list");
const clearFoodLogBtn = document.getElementById("clear-foodlog");
const weeklyChart = document.getElementById("weekly-chart");
const navLinks = document.querySelectorAll(".nav-link");
const backToMealsBtn = document.getElementById("back-to-meals-btn");
async function loadMeals() {
  try {
    const meals = await getMeals();
    const first25Meals = meals.slice(0, 25);
    setMeals(first25Meals);
    renderMeals(first25Meals, recipesGrid);
    updateRecipesCount(first25Meals.length);
  } catch (error) {
    console.error("Error loading meals:", error);
    recipesGrid.innerHTML = `
      <p class="col-span-full text-center text-red-500 py-10">
        Failed to load recipes.
      </p>
    `;
  }
}
async function loadCategories() {
  try {
    const categories = await getCategories();
    setCategories(categories);
    renderCategories(categories, categoriesGrid);
  } catch (error) {
    console.error("Error loading categories:", error);
  }
}
async function loadAreas() {
  try {
    const areas = await getAreas();
    cuisinesContainer.innerHTML = `
      <button
        class="cuisine-btn px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
        data-area=""
      >
        All Cuisines
      </button>
    `;
    areas.forEach((area) => {
      const button = document.createElement("button");
      button.className =
        "cuisine-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all";
      button.dataset.area = area.strArea;
      button.textContent = area.strArea;
      cuisinesContainer.appendChild(button);
    });
  } catch (error) {
    console.error("Error loading areas:", error);
  }
}
function updateRecipesCount(count) {
  recipesCount.textContent = `Showing ${count} recipes`;
}
async function handleSearch() {
  const query = searchInput.value.trim();
  setSearchQuery(query);
  if (!query) {
    await loadMeals();
    return;
  }
  try {
    const meals = await searchMeals(query);
    const first25Meals = meals.slice(0, 25);
    setMeals(first25Meals);
    renderMeals(first25Meals, recipesGrid);
    updateRecipesCount(first25Meals.length);
  } catch (error) {
    console.error("Error searching meals:", error);
  }
}
async function handleCategoryClick(event) {
  const categoryCard = event.target.closest(".category-card");
  if (!categoryCard) {
    return;
  }
  const category = categoryCard.dataset.category;
  setSelectedCategory(category);
  try {
    const meals = await getMealsByCategory(category);
    const first25Meals = meals.slice(0, 25);
    setMeals(first25Meals);
    renderMeals(first25Meals, recipesGrid);
    updateRecipesCount(first25Meals.length);
    showMealsPage();
  } catch (error) {
    console.error("Error filtering meals:", error);
  }
}
async function handleMealClick(event) {
  const mealCard = event.target.closest(".recipe-card");
  if (!mealCard) {
    return;
  }
  const mealId = mealCard.dataset.mealId;
  try {
    const meal = await getMealById(mealId);
    if (!meal) {
      return;
    }
    setCurrentMeal(meal);
    renderMealDetails(meal);
    showMealDetails();
  } catch (error) {
    console.error("Error loading meal details:", error);
  }
}
function showMealsPage() {
  setCurrentPage("meals");
  mealsSections.forEach((section) => {
    if (section) {
      section.style.display = "";
    }
  });
  mealDetailsSection.style.display = "none";
  if (productsSection) {
    productsSection.style.display = "none";
  }
  if (foodlogSection) {
    foodlogSection.style.display = "none";
  }
  updateActiveNav("meals");
  window.location.hash = "meals";
}
function showMealDetails() {
  setCurrentPage("meal-details");
  mealsSections.forEach((section) => {
    if (section) {
      section.style.display = "none";
    }
  });
  mealDetailsSection.style.display = "";
  if (productsSection) {
    productsSection.style.display = "none";
  }
  if (foodlogSection) {
    foodlogSection.style.display = "none";
  }
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}
function updateActiveNav(page) {
  navLinks.forEach((link) => {
    link.classList.remove("bg-emerald-50", "text-emerald-700");
    link.classList.add("text-gray-600");
    if (
      (page === "meals" && link.textContent.includes("Meals")) ||
      (page === "products" && link.textContent.includes("Product")) ||
      (page === "foodlog" && link.textContent.includes("Food Log"))
    ) {
      link.classList.remove("text-gray-600");
      link.classList.add("bg-emerald-50", "text-emerald-700");
    }
  });
}
async function handleProductSearch() {
  const query = productSearchInput.value.trim();
  if (!query) {
    return;
  }
  try {
    productsCount.textContent = "Searching...";
    const products = await searchFood(query);
    const firstProducts = products.slice(0, 25);
    setProducts(firstProducts);
    renderProducts(firstProducts, productsGrid);
    productsCount.textContent = `Showing ${firstProducts.length} products`;
  } catch (error) {
    console.error("Error searching products:", error);
    productsGrid.innerHTML = `
      <p class="col-span-full text-center text-red-500 py-10">
        Failed to load products.
      </p>
    `;
    productsCount.textContent = "Failed to load products";
  }
}
async function handleProductCategory(event) {
  const category = event.currentTarget.textContent.trim();
  try {
    productsCount.textContent = "Searching...";
    const products = await getFoodsByCategory(category);
    const firstProducts = products.slice(0, 25);
    setProducts(firstProducts);
    renderProducts(firstProducts, productsGrid);
    productsCount.textContent = `Showing ${firstProducts.length} products`;
  } catch (error) {
    console.error("Error loading category products:", error);
    productsGrid.innerHTML = `
      <p class="col-span-full text-center text-red-500 py-10">
        Failed to load products.
      </p>
    `;
    productsCount.textContent = "Failed to load products";
  }
}
async function handleBarcodeLookup() {
  const barcode = barcodeInput.value.trim();

  if (!barcode) {
    return;
  }

  try {
    productsCount.textContent = "Searching...";

    const products = await getFoodByBarcode(barcode);

    const firstProducts = products.slice(0, 25);

    setProducts(firstProducts);

    renderProducts(firstProducts, productsGrid);

    productsCount.textContent = `Showing ${firstProducts.length} products`;
  } catch (error) {
    console.error("Error looking up barcode:", error);

    productsGrid.innerHTML = `
      <p class="col-span-full text-center text-red-500 py-10">
        Failed to find product.
      </p>
    `;

    productsCount.textContent = "Product not found";
  }
}
function handleNutriScoreFilter(event) {
  const grade = event.currentTarget.dataset.grade;
  appState.selectedProductGrade = grade;
  const filteredProducts = grade
    ? appState.products.filter((product) => product.nutriscore_grade === grade)
    : appState.products;
  renderProducts(filteredProducts, productsGrid);
  productsCount.textContent = `Showing ${filteredProducts.length} products`;
  nutriScoreFilters.forEach((button) => {
    button.classList.remove("bg-emerald-600", "text-white");
    button.classList.add("bg-gray-100", "text-gray-700");
  });
  event.currentTarget.classList.remove("bg-gray-100", "text-gray-700");
  event.currentTarget.classList.add("bg-emerald-600", "text-white");
}
async function handleCuisineClick(event) {
  const button = event.target.closest(".cuisine-btn");
  if (!button) {
    return;
  }
  const area = button.dataset.area;
  document.querySelectorAll(".cuisine-btn").forEach((btn) => {
    btn.classList.remove("bg-emerald-600", "text-white");
    btn.classList.add("bg-gray-100", "text-gray-700");
  });
  button.classList.remove("bg-gray-100", "text-gray-700");
  button.classList.add("bg-emerald-600", "text-white");
  if (!area) {
    await loadMeals();
    return;
  }
  try {
    const meals = await getMealsByArea(area);
    const first25Meals = meals.slice(0, 25);
    setMeals(first25Meals);
    renderMeals(first25Meals, recipesGrid);
    updateRecipesCount(first25Meals.length);
  } catch (error) {
    console.error("Error filtering meals by area:", error);
  }
}
function handleLogMeal() {
  const meal = appState.currentMeal;
  if (!meal) {
    console.error("No current meal found");
    return;
  }
  const nutrition = meal.nutrition?.perServing;
  if (!nutrition) {
    Swal.fire({
      icon: "warning",
      title: "Nutrition Not Ready",
      text: "Please wait until the nutrition calculation is complete.",
      showConfirmButton: false,
      timer: 1500,
    });
    return;
  }
  let servings = 1;
  Swal.fire({
    title: "Log This Meal",
    html: `
      <div class="text-left">
        <p class="text-gray-500 mb-4">${meal.strMeal}</p>

        <div class="flex items-center justify-between mb-4">
          <span class="font-semibold">Number of Servings</span>

          <div class="flex items-center gap-3">
            <button
              type="button"
              id="decrease-serving"
              class="px-4 py-2 bg-gray-100 rounded-lg text-xl"
            >
              −
            </button>

            <span
              id="serving-count"
              class="px-5 py-2 border rounded-lg font-bold"
            >
              1
            </span>

            <button
              type="button"
              id="increase-serving"
              class="px-4 py-2 bg-gray-100 rounded-lg text-xl"
            >
              +
            </button>
          </div>
        </div>

        <div class="bg-emerald-50 rounded-xl p-4">
          <p class="text-sm text-gray-600 mb-3">
            Estimated nutrition per serving:
          </p>

          <div class="grid grid-cols-4 gap-2 text-center">
            <div>
              <p id="modal-calories" class="font-bold text-emerald-600">
                ${Math.round(nutrition.calories)}
              </p>
              <p class="text-xs text-gray-500">Calories</p>
            </div>

            <div>
              <p id="modal-protein" class="font-bold text-blue-600">
                ${Math.round(nutrition.protein)}g
              </p>
              <p class="text-xs text-gray-500">Protein</p>
            </div>

            <div>
              <p id="modal-carbs" class="font-bold text-orange-500">
                ${Math.round(nutrition.carbs)}g
              </p>
              <p class="text-xs text-gray-500">Carbs</p>
            </div>

            <div>
              <p id="modal-fat" class="font-bold text-purple-600">
                ${Math.round(nutrition.fat)}g
              </p>
              <p class="text-xs text-gray-500">Fat</p>
            </div>
          </div>
        </div>
      </div>
    `,
    showCancelButton: true,
    confirmButtonText: "Log Meal",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#2563eb",
    didOpen: () => {
      const decreaseBtn = document.getElementById("decrease-serving");
      const increaseBtn = document.getElementById("increase-serving");
      const servingCount = document.getElementById("serving-count");
      const calories = document.getElementById("modal-calories");
      const protein = document.getElementById("modal-protein");
      const carbs = document.getElementById("modal-carbs");
      const fat = document.getElementById("modal-fat");
      function updateNutrition() {
        servingCount.textContent = servings;
        calories.textContent = Math.round(nutrition.calories * servings);
        protein.textContent = `${Math.round(nutrition.protein * servings)}g`;
        carbs.textContent = `${Math.round(nutrition.carbs * servings)}g`;
        fat.textContent = `${Math.round(nutrition.fat * servings)}g`;
      }
      decreaseBtn.addEventListener("click", () => {
        if (servings > 1) {
          servings--;
          updateNutrition();
        }
      });
      increaseBtn.addEventListener("click", () => {
        servings++;
        updateNutrition();
      });
    },
  }).then((result) => {
    if (!result.isConfirmed) {
      return;
    }
    addToFoodLog({
      id: meal.idMeal,
      name: meal.strMeal,
      strMeal: meal.strMeal,
      image: meal.strMealThumb,
      calories: Math.round(nutrition.calories * servings),
      protein: Math.round(nutrition.protein * servings),
      carbs: Math.round(nutrition.carbs * servings),
      fat: Math.round(nutrition.fat * servings),
      servings: servings,
      type: "meal",
      loggedAt: new Date().toISOString(),
    });
    Swal.fire({
      icon: "success",
      title: "Meal Logged!",
      text: `${meal.strMeal} (${servings} serving${
        servings > 1 ? "s" : ""
      }) has been added to your daily log.`,
      showConfirmButton: false,
      timer: 1000,
      timerProgressBar: false,
    });
  });
}
function loadFoodLog() {
  renderFoodLog(appState.foodLog, loggedItemsList ,showMealsPage, showProductsPage);
  renderWeeklyOverview(appState.foodLog, weeklyChart);
  renderWeeklyStats(appState.foodLog);
  const loggedItemsTitle = document.querySelector("#foodlog-today-section h4");
  if (loggedItemsTitle) {
    loggedItemsTitle.textContent = `Logged Items (${appState.foodLog.length})`;
  }
  if (clearFoodLogBtn) {
    clearFoodLogBtn.style.display =
      appState.foodLog.length > 0 ? "block" : "none";
  }
  updateFoodLogDate();
}
function updateFoodLogDate() {
  const dateElement = document.getElementById("foodlog-date");
  if (!dateElement) {
    return;
  }
  const today = new Date();
  dateElement.textContent = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}
function handleFoodLogRemove(event) {
  const removeButton = event.target.closest(".remove-foodlog-item");
  if (!removeButton) {
    return;
  }
  const index = Number(removeButton.dataset.index);
  removeFromFoodLog(index);
  loadFoodLog();
}
function handleClearFoodLog() {
  if (appState.foodLog.length === 0) {
    return;
  }
  Swal.fire({
    title: "Clear Food Log?",
    text: "All logged items will be removed.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, clear it",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (result.isConfirmed) {
      clearFoodLog();
      loadFoodLog();
      Swal.fire({
        icon: "success",
        title: "Food Log Cleared",
        text: "All logged items have been removed.",
        showConfirmButton: false,
        timer: 1000,
      });
    }
  });
}
function setupEvents() {
  cuisinesContainer.addEventListener("click", handleCuisineClick);
  searchInput.addEventListener("input", handleSearch);
  searchProductBtn.addEventListener("click", handleProductSearch);
  lookupBarcodeBtn.addEventListener("click", handleBarcodeLookup);
  nutriScoreFilters.forEach((button) => {
    button.addEventListener("click", handleNutriScoreFilter);
  });
  productCategoryButtons.forEach((button) => {
    button.addEventListener("click", handleProductCategory);
  });
  categoriesGrid.addEventListener("click", handleCategoryClick);
  recipesGrid.addEventListener("click", handleMealClick);
  backToMealsBtn.addEventListener("click", showMealsPage);
  loggedItemsList.addEventListener("click", handleFoodLogRemove);
  clearFoodLogBtn.addEventListener("click", handleClearFoodLog);
  const logMealBtn = document.getElementById("log-meal-btn");
  if (logMealBtn) {
    logMealBtn.addEventListener("click", handleLogMeal);
  }
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (link.textContent.includes("Meals")) {
        showMealsPage();
      }
      if (link.textContent.includes("Product")) {
        showProductsPage();
      }
      if (link.textContent.includes("Food Log")) {
        showFoodLogPage();
      }
    });
  });
}
function showProductsPage() {
  setCurrentPage("products");
  mealsSections.forEach((section) => {
    if (section) {
      section.style.display = "none";
    }
  });
  mealDetailsSection.style.display = "none";
  productsSection.style.display = "";
  foodlogSection.style.display = "none";
  updateActiveNav("products");
  window.location.hash = "products";
}
function showFoodLogPage() {
  setCurrentPage("foodlog");
  mealsSections.forEach((section) => {
    if (section) {
      section.style.display = "none";
    }
  });
  mealDetailsSection.style.display = "none";
  productsSection.style.display = "none";
  foodlogSection.style.display = "";
  updateActiveNav("foodlog");
  loadFoodLog();
  window.location.hash = "foodlog";
}
async function initializeApp() {
  try {
    await Promise.all([loadMeals(), loadCategories(), loadAreas()]);
    setupEvents();
  } catch (error) {
    console.error("Application initialization failed:", error);
  } finally {
    loadingOverlay.style.opacity = "0";
    setTimeout(() => {
      loadingOverlay.style.display = "none";
    }, 500);
  }
}
initializeApp();
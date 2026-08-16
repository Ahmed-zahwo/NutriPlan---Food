import { analyzeNutrition } from "../api/nutrition.js";
import { setCurrentMeal, addToFoodLog } from "../state/appState.js";
const categoryStyles = {
  Beef: {
    bg: "bg-red-50",
    border: "border-red-200",
    iconBg: "bg-red-500",
    icon: "fa-drumstick-bite",
  },
  Chicken: {
    bg: "bg-orange-50",
    border: "border-orange-200",
    iconBg: "bg-orange-500",
    icon: "fa-drumstick-bite",
  },
  Dessert: {
    bg: "bg-pink-50",
    border: "border-pink-200",
    iconBg: "bg-pink-500",
    icon: "fa-cake-candles",
  },
  Lamb: {
    bg: "bg-orange-50",
    border: "border-orange-200",
    iconBg: "bg-orange-500",
    icon: "fa-drumstick-bite",
  },
  Miscellaneous: {
    bg: "bg-slate-50",
    border: "border-slate-200",
    iconBg: "bg-slate-500",
    icon: "fa-cubes",
  },
  Pasta: {
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    iconBg: "bg-yellow-500",
    icon: "fa-bowl-food",
  },
  Pork: {
    bg: "bg-red-50",
    border: "border-red-200",
    iconBg: "bg-red-500",
    icon: "fa-bacon",
  },
  Seafood: {
    bg: "bg-sky-50",
    border: "border-sky-200",
    iconBg: "bg-blue-500",
    icon: "fa-fish",
  },
  Side: {
    bg: "bg-green-50",
    border: "border-green-200",
    iconBg: "bg-green-500",
    icon: "fa-carrot",
  },
  Starter: {
    bg: "bg-cyan-50",
    border: "border-cyan-200",
    iconBg: "bg-cyan-500",
    icon: "fa-plate-wheat",
  },
  Vegan: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    iconBg: "bg-emerald-500",
    icon: "fa-leaf",
  },
  Vegetarian: {
    bg: "bg-lime-50",
    border: "border-lime-200",
    iconBg: "bg-lime-500",
    icon: "fa-seedling",
  },
  Breakfast: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    iconBg: "bg-amber-500",
    icon: "fa-mug-hot",
  },
  Goat: {
    bg: "bg-green-50",
    border: "border-green-200",
    iconBg: "bg-green-500",
    icon: "fa-drumstick-bite",
  },
};
export function renderCategories(categories, container) {
  container.innerHTML = "";
  categories.forEach((category) => {
    const categoryName = category.strCategory;
    const style = categoryStyles[categoryName] || {
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      iconBg: "bg-emerald-500",
      icon: "fa-utensils",
    };
    const categoryCard = document.createElement("div");
    categoryCard.className = `
      category-card
      ${style.bg}
      ${style.border}
      rounded-xl
      p-3
      border
      hover:shadow-md
      cursor-pointer
      transition-all
      group
    `;
    categoryCard.dataset.category = categoryName;
    categoryCard.innerHTML = `
      <div class="flex items-center gap-2.5">
        <div
          class="text-white w-9 h-9 ${style.iconBg}
          rounded-lg flex items-center justify-center
          group-hover:scale-110 transition-transform shadow-sm"
        >
          <i class="fa-solid ${style.icon}"></i>
        </div>
        <div>
          <h3 class="text-sm font-bold text-gray-900">
            ${categoryName}
          </h3>
        </div>
      </div>
    `;
    container.appendChild(categoryCard);
  });
}
let currentView = "grid";
export function renderMeals(meals, container) {
  container.innerHTML = "";
  meals.forEach((meal) => {
    const mealCard = document.createElement("div");
    mealCard.className =
      "recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";
    mealCard.dataset.mealId = meal.idMeal;
    mealCard.innerHTML = `
      <div class="relative h-48 overflow-hidden">
        <img
          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src="${meal.strMealThumb}"
          alt="${meal.strMeal}"
          loading="lazy"
        />
       <div class="absolute bottom-3 left-3 flex gap-2">
        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
        <i class="fa-solid fa-tag text-emerald-600 mr-1"></i>
        ${meal.strCategory || "Meal"}
        </span>
        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
        ${meal.strArea || "Unknown"}
        </span>
       </div>
      </div>
      <div class="p-4">
        <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
          ${meal.strMeal}
        </h3>
        <p class="text-xs text-gray-600 mb-3 line-clamp-2">
          Delicious recipe to try!
        </p>
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-gray-900">
            <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
            ${meal.strCategory || "Meal"}
          </span>
          <span class="font-semibold text-gray-500">
            <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
            ${meal.strArea || "Unknown"}
          </span>
        </div>
      </div>
    `;
    container.appendChild(mealCard);
  });
}
const gridViewBtn = document.getElementById("grid-view-btn");
const listViewBtn = document.getElementById("list-view-btn");
gridViewBtn.addEventListener("click", () => {
  currentView = "grid";
  updateView();
});
listViewBtn.addEventListener("click", () => {
  currentView = "list";
  updateView();
}); 
function updateView() {
  const recipesGrid = document.getElementById("recipes-grid");
  const cards = document.querySelectorAll(".recipe-card");
  if (currentView === "grid") {
    recipesGrid.className = "grid grid-cols-4 gap-5";
    cards.forEach((card) => {
      card.className =
        "recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";
      const imageContainer = card.querySelector(".relative");
      imageContainer.className =
        "relative h-48 overflow-hidden";
      const content = card.querySelector(".p-4");
      content.className = "p-4";
      const badges = imageContainer.querySelector(".absolute");
      if (badges) {
        badges.classList.remove("hidden");
      }
    });
  } else {
    recipesGrid.className = "grid grid-cols-2 gap-4";
    cards.forEach((card) => {
      card.className =
        "recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group flex";
      const imageContainer = card.querySelector(".relative");
      imageContainer.className =
        "relative w-48 h-32 flex-shrink-0 overflow-hidden";
      const content = card.querySelector(".p-4");
      content.className =
        "p-4 flex-1 flex flex-col justify-center";
      const badges = imageContainer.querySelector(".absolute");
      if (badges) {
        badges.classList.add("hidden");
      }
    });
  }
}
export function renderMealDetails(meal) {
  const mealDetails = document.getElementById("meal-details");
  if (!mealDetails) {
    return;
  }
  const image = mealDetails.querySelector(".relative.h-80 img");
  const title = mealDetails.querySelector(".relative.h-80 h1");
  const tags = mealDetails.querySelector(
    ".relative.h-80 .flex.items-center.gap-3",
  );
  const logButton = document.getElementById("log-meal-btn");
  if (image) {
    image.src = meal.strMealThumb;
    image.alt = meal.strMeal;
  }
  if (title) {
    title.textContent = meal.strMeal;
  }
  if (tags) {
    tags.innerHTML = `
      <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">
        ${meal.strCategory || "Meal"}
      </span>
      <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">
        ${meal.strArea || "Unknown"}
      </span>
      ${
        meal.strTags
          ? `
            <span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">
              ${meal.strTags.split(",")[0]}
            </span>
          `
          : ""
      }
    `;
  }

  if (logButton) {
    logButton.dataset.mealId = meal.idMeal;
  }

  renderIngredients(meal);
  renderInstructions(meal);
  renderVideo(meal);
  calculateMealNutrition(meal);
}
function renderIngredients(meal) {
  const ingredientsContainer = document.querySelector(
    "#meal-details .grid.grid-cols-1.md\\:grid-cols-2",
  );
  if (!ingredientsContainer) {
    return;
  }
  ingredientsContainer.innerHTML = "";
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        ingredient: ingredient.trim(),
        measure: measure ? measure.trim() : "",
      });
    }
  }
  ingredients.forEach((item) => {
    const ingredientElement = document.createElement("div");
    ingredientElement.className =
      "flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors";
    ingredientElement.innerHTML = `
      <input
        type="checkbox"
        class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
      />
      <span class="text-gray-700">
        <span class="font-medium text-gray-900">
          ${item.measure}
        </span>
        ${item.ingredient}
      </span>
    `;
    ingredientsContainer.appendChild(ingredientElement);
  });
}
function renderInstructions(meal) {
  const instructionsContainer = document.querySelector(
    "#meal-details .space-y-4",
  );
  if (!instructionsContainer || !meal.strInstructions) {
    return;
  }
  const steps = meal.strInstructions
    .split(/\r?\n/)
    .map((step) => step.trim())
    .filter((step) => step.length > 0);
  instructionsContainer.innerHTML = "";
  steps.forEach((step, index) => {
    const instructionElement = document.createElement("div");
    instructionElement.className =
      "flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors";
    instructionElement.innerHTML = `
      <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
        ${index + 1}
      </div>
      <p class="text-gray-700 leading-relaxed pt-2">
        ${step}
      </p>
    `;
    instructionsContainer.appendChild(instructionElement);
  });
}
function renderVideo(meal) {
  const iframe = document.querySelector("#meal-details iframe");
  if (!iframe) {
    return;
  }
  if (!meal.strYoutube) {
    iframe.src = "";
    return;
  }
  const videoId = meal.strYoutube.split("v=")[1]?.split("&")[0];
  if (videoId) {
    iframe.src = `https://www.youtube.com/embed/${videoId}`;
  }
}
export function renderProducts(products, container) {
  container.innerHTML = "";
  if (!products || products.length === 0) {
    container.innerHTML = `
      <p class="col-span-full text-center text-gray-500 py-10">
        No products found.
      </p>
    `;
    return;
  }
  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className =
      "product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";
    productCard.dataset.barcode = product.code || "";
    const nutrients = product.nutriments || {};
    const calories = formatNutrient(nutrients["energy-kcal_100g"]);
    const protein = formatNutrient(nutrients["proteins_100g"]);
    const carbs = formatNutrient(nutrients["carbohydrates_100g"]);
    const fat = formatNutrient(nutrients["fat_100g"]);
    const sugar = formatNutrient(nutrients["sugars_100g"]);
    const image = product.image_front_url || product.image_url || "";
    const productName = product.product_name || "Unknown Product";
    const brand = product.brands || "Unknown Brand";
    const quantity = product.quantity || "";
    const countries = product.countries || "";
    const nutriScore = product.nutriscore_grade
      ? product.nutriscore_grade.toUpperCase()
      : "";
    const nova = product.nova_group || "";
    productCard.innerHTML = `
      <div
        class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
      >
        ${
          image
            ? `
              <img
                class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                src="${image}"
                alt="${productName}"
                loading="lazy"
              />
            `
            : `
              <div class="text-emerald-500 text-5xl">
                <i class="fa-solid fa-bowl-food"></i>
              </div>
            `
        }
        ${
          nutriScore
            ? `
              <div
                class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
              >
                Nutri-Score ${nutriScore}
              </div>
            `
            : ""
        }
        ${
          nova
            ? `
              <div
                class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                title="NOVA ${nova}"
              >
                ${nova}
              </div>
            `
            : ""
        }
      </div>
      <div class="p-4">
        <p
          class="text-xs text-emerald-600 font-semibold mb-1 truncate"
        >
          ${brand}
        </p>
        <h3
          class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
        >
          ${productName}
        </h3>
        <div
          class="flex items-center gap-3 text-xs text-gray-500 mb-3"
        >
          ${
            quantity
              ? `
                <span>
                  <i class="fa-solid fa-weight-scale mr-1"></i>
                  ${quantity}
                </span>
              `
              : ""
          }
          <span>
            <i class="fa-solid fa-fire mr-1"></i>
            ${calories} kcal/100g
          </span>
        </div>
        ${
          countries
            ? `
              <div class="flex items-center gap-1 text-xs text-gray-500 mb-3">
                <i class="fa-solid fa-globe"></i>
                <span>${countries.split(",")[0]}</span>
              </div>
            `
            : ""
        }
        <div class="grid grid-cols-4 gap-1 text-center">
          <div class="bg-emerald-50 rounded p-1.5">
            <p class="text-xs font-bold text-emerald-700">
              ${protein}g
            </p>
            <p class="text-[10px] text-gray-500">
              Protein
            </p>
          </div>
          <div class="bg-blue-50 rounded p-1.5">
            <p class="text-xs font-bold text-blue-700">
              ${carbs}g
            </p>
            <p class="text-[10px] text-gray-500">
              Carbs
            </p>
          </div>
          <div class="bg-purple-50 rounded p-1.5">
            <p class="text-xs font-bold text-purple-700">
              ${fat}g
            </p>
            <p class="text-[10px] text-gray-500">
              Fat
            </p>
          </div>
          <div class="bg-orange-50 rounded p-1.5">
            <p class="text-xs font-bold text-orange-700">
              ${sugar}g
            </p>
            <p class="text-[10px] text-gray-500">
              Sugar
            </p>
          </div>
        </div>
      </div>
    `;
    container.appendChild(productCard);
    productCard.addEventListener("click", () => {
      const barcode = product.code;
      if (!barcode) return;
      showProductDetails(product);
    });
  });
}
function getNutriScoreLabel(score) {
  const labels = {
    A: "Excellent",
    B: "Good",
    C: "Average",
    D: "Poor",
    E: "Bad",
  };
  return labels[score] || "Unknown";
}
function getNovaLabel(nova) {
  const labels = {
    1: "Unprocessed",
    2: "Processed ingredients",
    3: "Processed",
    4: "Ultra-processed",
  };
  return labels[nova] || "Unknown";
}
function formatNutrient(value) {
  if (value === undefined || value === null || isNaN(value)) {
    return "0";
  }
  return Math.round(value * 10) / 10;
}
function getNutrientValue(nutrients, nutrientName) {
  const nutrient = nutrients.find((item) => item.nutrientName === nutrientName);
  return nutrient ? Math.round(nutrient.value * 10) / 10 : 0;
}
export function renderFoodLog(
  foodLog,
  container,
  showMealsPage,
  showProductsPage,
) {
  const totalCalories = foodLog.reduce(
    (total, item) => total + Number(item.calories || 0),
    0,
  );
  const totalProtein = foodLog.reduce(
    (total, item) => total + Number(item.protein || 0),
    0,
  );
  const totalCarbs = foodLog.reduce(
    (total, item) => total + Number(item.carbs || 0),
    0,
  );
  const totalFat = foodLog.reduce(
    (total, item) => total + Number(item.fat || 0),
    0,
  );
  const caloriesText = document.getElementById("foodlog-calories-text");
  const proteinText = document.getElementById("foodlog-protein-text");
  const carbsText = document.getElementById("foodlog-carbs-text");
  const fatText = document.getElementById("foodlog-fat-text");
  const caloriesProgress = document.getElementById("foodlog-calories-progress");
  const proteinProgress = document.getElementById("foodlog-protein-progress");
  const carbsProgress = document.getElementById("foodlog-carbs-progress");
  const fatProgress = document.getElementById("foodlog-fat-progress");
  const calorieGoal = 2000;
  const proteinGoal = 50;
  const carbsGoal = 250;
  const fatGoal = 65;
  if (caloriesText) {
    caloriesText.textContent = `${Math.round(totalCalories)} / ${calorieGoal} kcal`;
  }
  if (proteinText) {
    proteinText.textContent = `${Math.round(totalProtein)} / ${proteinGoal} g`;
  }
  if (carbsText) {
    carbsText.textContent = `${Math.round(totalCarbs)} / ${carbsGoal} g`;
  }
  if (fatText) {
    fatText.textContent = `${Math.round(totalFat)} / ${fatGoal} g`;
  }
  if (caloriesProgress) {
    caloriesProgress.style.width = `${Math.min((totalCalories / calorieGoal) * 100, 100)}%`;
  }
  if (proteinProgress) {
    proteinProgress.style.width = `${Math.min((totalProtein / proteinGoal) * 100, 100)}%`;
  }
  if (carbsProgress) {
    carbsProgress.style.width = `${Math.min((totalCarbs / carbsGoal) * 100, 100)}%`;
  }
  if (fatProgress) {
    fatProgress.style.width = `${Math.min((totalFat / fatGoal) * 100, 100)}%`;
  }
  container.innerHTML = "";
  if (foodLog.length === 0) {
    container.innerHTML = `
    <div class="text-center py-10">
      <i class="fa-solid fa-utensils text-5xl text-gray-300 mb-4"></i>
      <h3 class="text-lg font-semibold text-gray-900 mb-2">
        No food logged today
      </h3>
      <p class="text-sm text-gray-500 mb-6">
        Start tracking your nutrition by logging meals or scanning products
      </p>
      <div class="relative z-10 flex items-center justify-center gap-3">
        <button
          type="button"
          id="browse-recipes-btn"
          class="inline-flex items-center justify-center gap-2
                 px-5 py-3
                 rounded-xl
                 bg-emerald-600
                 text-white
                 border border-emerald-600
                 shadow-md
                 font-semibold
                 cursor-pointer
                 hover:bg-emerald-700
                 hover:shadow-lg
                 active:scale-95
                 transition-all duration-200"
        >
          <i class="fa-solid fa-plus text-white"></i>
          <span>Browse Recipes</span>
        </button>
        <button
          type="button"
          id="scan-product-btn"
          class="inline-flex items-center justify-center gap-2
                 px-5 py-3
                 rounded-xl
                 bg-blue-600
                 text-white
                 border border-blue-600
                 shadow-md
                 font-semibold
                 cursor-pointer
                 hover:bg-blue-700
                 hover:shadow-lg
                 active:scale-95
                 transition-all duration-200"
        >
          <i class="fa-solid fa-barcode text-white"></i>
          <span>Scan Product</span>
        </button>
      </div>
    </div>
  `;
    const browseRecipesBtn = document.getElementById("browse-recipes-btn");
    const scanProductBtn = document.getElementById("scan-product-btn");
    browseRecipesBtn?.addEventListener("click", showMealsPage);
    scanProductBtn?.addEventListener("click", showProductsPage);
    return;
  }
  foodLog.forEach((item, index) => {
    const itemElement = document.createElement("div");
    itemElement.className =
      "flex items-center justify-between p-4 bg-gray-50 rounded-xl";
    const itemName = item.name || item.strMeal || item.description || "Food";
    const image = item.image || item.strMealThumb || "";
    const servings = Number(item.servings || 1);
    let loggedTime = "";
    if (item.loggedAt) {
      loggedTime = new Date(item.loggedAt).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      });
    }
    itemElement.innerHTML = `
      <div class="flex items-center gap-4">
        <img
          src="${image}"
          alt="${itemName}"
          class="w-16 h-16 rounded-xl object-cover"
        />
        <div>
          <p class="font-semibold text-gray-900 text-lg">
            ${itemName}
          </p>
          <div class="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span>
              ${servings} serving${servings > 1 ? "s" : ""}
            </span>
            <span>•</span>
            <span class="text-emerald-600">
              ${item.type === "meal" ? "Recipe" : "Product"}
            </span>
          </div>
          ${
            loggedTime
              ? `
                <p class="text-xs text-gray-400 mt-1">
                  ${loggedTime}
                </p>
              `
              : ""
          }
        </div>
      </div>
      <div class="flex items-center gap-3">
        <div class="text-right">
          <p class="font-bold text-emerald-600 text-lg">
            ${Math.round(item.calories || 0)}
          </p>
          <p class="text-xs text-gray-500">
            kcal
          </p>
        </div>
        <span
          class="px-3 py-1 rounded-lg bg-blue-50 text-blue-600 text-sm"
        >
          ${Math.round(item.protein || 0)}g P
        </span>
        <span
          class="px-3 py-1 rounded-lg bg-amber-50 text-amber-600 text-sm"
        >
          ${Math.round(item.carbs || 0)}g C
        </span>
        <span
          class="px-3 py-1 rounded-lg bg-purple-50 text-purple-600 text-sm"
        >
          ${Math.round(item.fat || 0)}g F
        </span>
        <button
          class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-colors ml-2"
          data-index="${index}"
          title="Remove"
        >
          <i class="fa-solid fa-trash text-lg"></i>
        </button>
      </div>
    `;
    container.appendChild(itemElement);
  });
  renderWeeklyChart(foodLog);
}
export function renderWeeklyStats(foodLog) {
  const weeklyAverageValue = document.getElementById("weekly-average-value");
  const weeklyItemsValue = document.getElementById("weekly-items-value");
  const daysOnGoalValue = document.getElementById("days-on-goal-value");
  if (!weeklyAverageValue || !weeklyItemsValue || !daysOnGoalValue) {
    return;
  }
  const today = new Date();
  const last7Days = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setHours(0, 0, 0, 0);
    date.setDate(today.getDate() - i);
    last7Days.push(date);
  }
  const dailyCalories = last7Days.map((date) => {
    const dayItems = foodLog.filter((item) => {
      if (!item.loggedAt) {
        return false;
      }
      const loggedDate = new Date(item.loggedAt);
      return (
        loggedDate.getFullYear() === date.getFullYear() &&
        loggedDate.getMonth() === date.getMonth() &&
        loggedDate.getDate() === date.getDate()
      );
    });
    return dayItems.reduce(
      (total, item) => total + Number(item.calories || 0),
      0,
    );
  });
  const daysWithData = dailyCalories.filter((calories) => calories > 0);
  const totalWeeklyCalories = dailyCalories.reduce(
    (total, calories) => total + calories,
    0,
  );
  const weeklyAverage =
    daysWithData.length > 0 ? totalWeeklyCalories / daysWithData.length : 0;
  const weeklyItems = foodLog.filter((item) => {
    if (!item.loggedAt) {
      return false;
    }
    const loggedDate = new Date(item.loggedAt);
    const diffInDays = (today - loggedDate) / (1000 * 60 * 60 * 24);
    return diffInDays >= 0 && diffInDays < 7;
  });
  const calorieGoal = 2000;
  const daysOnGoal = dailyCalories.filter(
    (calories) =>
      calories >= calorieGoal * 0.9 && calories <= calorieGoal * 1.1,
  ).length;
  weeklyAverageValue.textContent = `${Math.round(weeklyAverage)} kcal`;
  weeklyItemsValue.textContent = `${weeklyItems.length} item${weeklyItems.length !== 1 ? "s" : ""}`;
  daysOnGoalValue.textContent = `${daysOnGoal} / 7`;
}
export function renderWeeklyChart(foodLog, container) {
  if (!container) {
    return;
  }
  const today = new Date();
  const weeklyData = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateKey = date.toISOString().split("T")[0];
    const dayItems = foodLog.filter((item) => {
      if (!item.loggedAt) {
        return false;
      }
      const itemDate = new Date(item.loggedAt).toISOString().split("T")[0];
      return itemDate === dateKey;
    });
    const calories = dayItems.reduce(
      (total, item) => total + Number(item.calories || 0),
      0,
    );
    weeklyData.push({
      date,
      calories,
    });
  }
  const labels = weeklyData.map((day) =>
    day.date.toLocaleDateString("en-US", {
      weekday: "short",
    }),
  );
  const calories = weeklyData.map((day) => Math.round(day.calories));
  container.innerHTML = "";
  Plotly.newPlot(
    container,
    [
      {
        x: labels,
        y: calories,
        type: "bar",
        text: calories.map((value) => `${value} kcal`),
        textposition: "auto",
        hovertemplate:
          "<b>%{x}</b><br>" + "Calories: %{y} kcal" + "<extra></extra>",
      },
    ],
    {
      margin: {
        t: 20,
        r: 20,
        b: 40,
        l: 55,
      },
      yaxis: {
        title: "Calories",
        rangemode: "tozero",
      },
      xaxis: {
        title: "Day",
      },
      paper_bgcolor: "rgba(0,0,0,0)",
      plot_bgcolor: "rgba(0,0,0,0)",
      showlegend: false,
    },
    {
      responsive: true,
      displayModeBar: false,
    },
  );
}
export function renderAreas(areas) {
  const container = document.getElementById("cuisine-filters");
  if (!container) {
    return;
  }
  container.innerHTML = "";
  const allButton = document.createElement("button");
  allButton.className =
    "cuisine-filter px-5 py-2.5 rounded-full text-sm font-semibold bg-emerald-600 text-white";
  allButton.dataset.area = "";
  allButton.textContent = "All Cuisines";
  container.appendChild(allButton);
  areas.forEach((area) => {
    const button = document.createElement("button");
    button.className =
      "cuisine-filter px-5 py-2.5 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-all whitespace-nowrap";
    button.dataset.area = area.strArea;
    button.textContent = area.strArea;
    container.appendChild(button);
  });
}
function getMealIngredients(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();

    if (ingredient) {
      ingredients.push(`${measure || ""} ${ingredient}`.trim());
    }
  }

  return ingredients;
}
async function calculateMealNutrition(meal) {
  const logButton = document.getElementById("log-meal-btn");

  if (logButton) {
    logButton.disabled = true;

    logButton.innerHTML = `
    <i class="fa-solid fa-spinner fa-spin"></i>
    <span>Calculating...</span>
  `;

    logButton.classList.add("opacity-60", "cursor-not-allowed");
  }
  const container = document.getElementById("nutrition-facts-container");

  if (!container) {
    return;
  }

  container.innerHTML = `
    <div class="flex flex-col items-center justify-center py-12">
      <div
        class="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mb-4"
      >
        <i class="fa-solid fa-calculator text-emerald-600 text-xl animate-pulse"></i>
      </div>

      <p class="font-semibold text-gray-700">
        Calculating Nutrition
      </p>

      <p class="text-sm text-gray-500 mt-1">
        Analyzing ingredients...
      </p>

      <div class="flex gap-1 mt-4">
        <span class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></span>
        <span class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:150ms]"></span>
        <span class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:300ms]"></span>
      </div>
    </div>
  `;

  try {
    const ingredients = getMealIngredients(meal);

    if (!ingredients.length) {
      throw new Error("No ingredients found");
    }

    const nutrition = await analyzeNutrition(meal.strMeal, ingredients);

    renderNutritionFacts(nutrition);

    meal.nutrition = nutrition;
    setCurrentMeal(meal);
    if (logButton) {
      logButton.disabled = false;

      logButton.innerHTML = `
    <i class="fa-solid fa-clipboard-list"></i>
    <span>Log This Meal</span>
  `;

      logButton.classList.remove("opacity-60", "cursor-not-allowed");
    }
  } catch (error) {
    console.error("Error calculating nutrition:", error);

    container.innerHTML = `
      <div class="text-center py-10">
        <i class="fa-solid fa-circle-exclamation text-red-500 text-3xl mb-3"></i>

        <p class="font-semibold text-gray-700">
          Unable to calculate nutrition
        </p>

        <p class="text-sm text-gray-500 mt-1">
          ${error.message}
        </p>
      </div>
    `;
  }
}
function renderNutritionFacts(nutrition) {
  const container = document.getElementById("nutrition-facts-container");

  if (!container) {
    return;
  }

  const { servings, totals, perServing } = nutrition;

  const calories = Math.round(perServing.calories || 0);
  const protein = Math.round(perServing.protein || 0);
  const carbs = Math.round(perServing.carbs || 0);
  const fat = Math.round(perServing.fat || 0);
  const fiber = Math.round(perServing.fiber || 0);
  const sugar = Math.round(perServing.sugar || 0);

  const proteinPercent = Math.min((protein / 50) * 100, 100);
  const carbsPercent = Math.min((carbs / 250) * 100, 100);
  const fatPercent = Math.min((fat / 65) * 100, 100);
  const fiberPercent = Math.min((fiber / 28) * 100, 100);
  const sugarPercent = Math.min((sugar / 50) * 100, 100);

  container.innerHTML = `
    <p class="text-sm text-gray-500 mb-4">
      Per serving
    </p>

    <div
      class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
    >
      <p class="text-sm text-gray-600">
        Calories per serving
      </p>

      <p class="text-4xl font-bold text-emerald-600">
        ${calories}
      </p>

      <p class="text-xs text-gray-500 mt-1">
        Total: ${Math.round(totals.calories || 0)} cal
      </p>
    </div>

    <div class="space-y-4">

      ${createNutritionRow("Protein", protein, "emerald", proteinPercent)}

      ${createNutritionRow("Carbs", carbs, "blue", carbsPercent)}

      ${createNutritionRow("Fat", fat, "purple", fatPercent)}

      ${createNutritionRow("Fiber", fiber, "orange", fiberPercent)}

      ${createNutritionRow("Sugar", sugar, "pink", sugarPercent)}

    </div>

    <div class="mt-6 pt-6 border-t border-gray-100">

      <h3 class="text-sm font-semibold text-gray-900 mb-3">
        Vitamins & Minerals (% Daily Value)
      </h3>

      <div class="grid grid-cols-2 gap-3 text-sm">

        <div class="flex justify-between">
          <span class="text-gray-600">Sodium</span>
          <span class="font-medium">
            ${Math.round(perServing.sodium || 0)}mg
          </span>
        </div>

        <div class="flex justify-between">
          <span class="text-gray-600">Cholesterol</span>
          <span class="font-medium">
            ${Math.round(perServing.cholesterol || 0)}mg
          </span>
        </div>

        <div class="flex justify-between">
          <span class="text-gray-600">Saturated Fat</span>
          <span class="font-medium">
            ${Math.round(perServing.saturatedFat || 0)}g
          </span>
        </div>

        <div class="flex justify-between">
          <span class="text-gray-600">Servings</span>
          <span class="font-medium">
            ${servings || 1}
          </span>
        </div>

      </div>

    </div>
  `;
}
function createNutritionRow(label, value, color, percent) {
  return `
    <div>
      <div class="flex items-center justify-between">

        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-${color}-500"></div>

          <span class="text-gray-700">
            ${label}
          </span>
        </div>

        <span class="font-bold text-gray-900">
          ${value}g
        </span>

      </div>

      <div class="w-full bg-gray-100 rounded-full h-2 mt-2">
        <div
          class="bg-${color}-500 h-2 rounded-full transition-all duration-500"
          style="width: ${percent}%"
        ></div>
      </div>
    </div>
  `;
}
export function renderWeeklyOverview(foodLog, container) {
  if (!container) {
    return;
  }

  const today = new Date();

  // Monday = 0 ... Sunday = 6
  const currentDay = today.getDay();
  const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;

  const monday = new Date(today);
  monday.setDate(today.getDate() + mondayOffset);
  monday.setHours(0, 0, 0, 0);

  const days = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(monday);

    date.setDate(monday.getDate() + i);

    const dayName = date.toLocaleDateString("en-US", {
      weekday: "short",
    });

    const dayNumber = date.getDate();

    let calories = 0;
    let itemsCount = 0;

    foodLog.forEach((item) => {
      if (!item.loggedAt) {
        return;
      }

      const loggedDate = new Date(item.loggedAt);

      if (
        loggedDate.getFullYear() === date.getFullYear() &&
        loggedDate.getMonth() === date.getMonth() &&
        loggedDate.getDate() === date.getDate()
      ) {
        calories += Number(item.calories || 0);
        itemsCount++;
      }
    });

    const isToday =
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate();

    days.push({
      dayName,
      dayNumber,
      calories,
      itemsCount,
      isToday,
    });
  }

  container.className = "flex items-center justify-between gap-2";

  container.innerHTML = days
    .map(
      (day) => `
        <div
          class="flex-1 text-center rounded-2xl py-3 px-2
          ${day.isToday ? "bg-indigo-100" : "bg-transparent"}"
        >

          <p class="text-sm text-gray-500 mb-2">
            ${day.dayName}
          </p>

          <p class="text-lg font-medium text-gray-900 mb-3">
            ${day.dayNumber}
          </p>

          <p
            class="text-2xl font-bold
            ${day.calories > 0 ? "text-emerald-600" : "text-gray-300"}"
          >
            ${Math.round(day.calories)}
          </p>

          <p
            class="text-sm
            ${day.calories > 0 ? "text-emerald-600" : "text-gray-300"}"
          >
            kcal
          </p>

          ${
            day.itemsCount > 0
              ? `
                <p class="text-sm text-gray-400 mt-1">
                  ${day.itemsCount}
                  ${day.itemsCount === 1 ? "item" : "items"}
                </p>
              `
              : ""
          }

        </div>
      `,
    )
    .join("");
}
export function showProductDetails(product) {
  const nutrients = product.nutriments || {};
  const image = product.image_front_url || product.image_url || "";
  const name = product.product_name || "Unknown Product";
  const brand = product.brands || "Unknown Brand";
  const quantity = product.quantity || "";
  const nutriScore = product.nutriscore_grade
    ? product.nutriscore_grade.toUpperCase()
    : "N/A";
  const nova = product.nova_group || "N/A";
  const calories = nutrients["energy-kcal_100g"] || 0;
  const protein = nutrients["proteins_100g"] || 0;
  const carbs = nutrients["carbohydrates_100g"] || 0;
  const fat = nutrients["fat_100g"] || 0;
  const sugar = nutrients["sugars_100g"] || 0;
  const saturatedFat = nutrients["saturated-fat_100g"] || 0;
  const fiber = nutrients["fiber_100g"] || 0;
  const salt = nutrients["salt_100g"] || 0;
  const ingredients =
    product.ingredients_text || "Ingredients information not available.";
  const allergens = Array.isArray(product.allergens_tags)
    ? product.allergens_tags
        .map((allergen) =>
          allergen.replace(/^[a-z]{2}:/i, "").replace(/-/g, " "),
        )
        .join(", ")
    : "";
  const modal = document.createElement("div");
  modal.id = "product-details-modal";
  modal.className =
  "fixed inset-0 flex items-center justify-center p-4";
modal.style.zIndex = "999999";
modal.style.backgroundColor = "rgba(0, 0, 0, 0.65)";
  modal.innerHTML = `
    <div
      class="
        relative
        bg-white
        rounded-3xl
        w-full
        max-w-2xl
        max-h-[90vh]
        overflow-y-auto
        shadow-2xl
        p-6 md:p-8
      "
    >

      <!-- Close Button -->
      <button
        id="close-product-modal"
        class="
          absolute
          top-4
          right-4
          w-10
          h-10
          bg-gray-100
          hover:bg-gray-200
          text-gray-500
          hover:text-gray-800
          rounded-full
          flex
          items-center
          justify-center
          transition-colors
          z-20
        "
      >
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>

      <div class="space-y-6 pt-2">


        <div class="flex flex-col sm:flex-row items-center sm:items-start gap-6">

          <!-- Product Image -->
          <div
            class="
              w-32
              h-32
              shrink-0
              bg-gray-50
              rounded-2xl
              border
              border-gray-100
              flex
              items-center
              justify-center
              overflow-hidden
              p-2
              shadow-inner
            "
          >
            ${
              image
                ? `
                  <img
                    src="${image}"
                    alt="${name}"
                    class="w-full h-full object-contain"
                  />
                `
                : `
                  <i class="fa-solid fa-bowl-food text-4xl text-gray-300"></i>
                `
            }
          </div>

          <div class="flex-1 min-w-0 text-center sm:text-left">

            <p class="text-xs font-bold tracking-wider text-emerald-600 uppercase mb-1">
              ${brand}
            </p>

            <h2 class="text-2xl font-extrabold text-gray-900 leading-snug mb-1">
              ${name}
            </h2>

            ${
              quantity
                ? `<p class="text-sm text-gray-500 mb-4">${quantity}</p>`
                : ""
            }

            <div class="flex flex-wrap items-center justify-center sm:justify-start gap-3">

              <!-- Nutri Score -->
              <div class="bg-red-50 border border-red-100 rounded-xl px-3 py-1.5 flex items-center gap-2.5">
                <div class="w-7 h-7 bg-red-600 text-white rounded-lg flex items-center justify-center text-sm font-black shadow-sm">
                  ${nutriScore}
                </div>
                <div class="text-left">
                  <p class="font-bold text-gray-800 text-xs">Nutri-Score</p>
                  <p class="text-[11px] text-gray-500">${getNutriScoreLabel(nutriScore)}</p>
                </div>
              </div>

              <!-- NOVA -->
              <div class="bg-orange-50 border border-orange-100 rounded-xl px-3 py-1.5 flex items-center gap-2.5">
                <div class="w-7 h-7 bg-orange-500 text-white rounded-lg flex items-center justify-center text-sm font-black shadow-sm">
                  ${nova}
                </div>
                <div class="text-left">
                  <p class="font-bold text-gray-800 text-xs">NOVA</p>
                  <p class="text-[11px] text-gray-500">${getNovaLabel(nova)}</p>
                </div>
              </div>

            </div>

          </div>

        </div>


        <div class="bg-emerald-50/60 rounded-2xl p-5 border border-emerald-100 space-y-4">

          <div class="flex items-center justify-between border-b border-emerald-100/70 pb-3">
            <div class="flex items-center gap-2 text-slate-800 font-bold text-base">
              <i class="fa-solid fa-chart-pie text-emerald-500"></i>
              <h3>Nutrition Facts</h3>
            </div>
            <span class="text-xs text-gray-400 font-medium">(per 100g)</span>
          </div>

          <div class="text-center py-1">
            <p class="text-3xl font-black text-slate-800">${formatNutrient(calories)}</p>
            <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mt-0.5">Calories</p>
          </div>

          <div class="grid grid-cols-4 gap-2.5">
            ${nutritionItem(protein, "Protein", "emerald")}
            ${nutritionItem(carbs, "Carbs", "blue")}
            ${nutritionItem(fat, "Fat", "purple")}
            ${nutritionItem(sugar, "Sugar", "orange")}
          </div>

          <div class="grid grid-cols-3 gap-2 pt-2 border-t border-emerald-100/70">
            ${smallNutritionItem(saturatedFat, "Saturated Fat")}
            ${smallNutritionItem(fiber, "Fiber")}
            ${smallNutritionItem(salt, "Salt")}
          </div>

        </div>


        <div class="bg-gray-50 rounded-2xl p-5 border border-gray-100">
          <div class="flex items-center gap-2 text-slate-800 font-bold mb-2">
            <i class="fa-solid fa-list-check text-slate-500"></i>
            <h3>Ingredients</h3>
          </div>
          <p class="text-gray-600 text-xs sm:text-sm leading-relaxed">${ingredients}</p>
        </div>


        ${
          allergens
            ? `
              <div class="bg-red-50 rounded-2xl p-5 border border-red-100">
                <div class="flex items-center gap-2 text-red-600 font-bold mb-1">
                  <i class="fa-solid fa-triangle-exclamation"></i>
                  <h3>Allergens</h3>
                </div>
                <p class="text-red-600 text-xs sm:text-sm font-medium leading-relaxed">${allergens}</p>
              </div>
            `
            : ""
        }


        <div class="flex flex-col sm:flex-row gap-3">
          <button
            id="log-product-food"
            class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <i class="fa-solid fa-plus"></i>
            Log This Food
          </button>

          <button
            id="close-product-modal-footer"
            class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm py-3.5 rounded-xl transition-colors"
          >
            Close
          </button>
        </div>

      </div>

    </div>
  `;
  document.body.appendChild(modal);

  const closeModal = () => {
    modal.remove();
  };

  document
    .getElementById("close-product-modal")
    ?.addEventListener("click", closeModal);

  document
    .getElementById("close-product-modal-footer")
    ?.addEventListener("click", closeModal);

  const logProductButton = document.getElementById("log-product-food");

  logProductButton?.addEventListener("click", () => {
    addToFoodLog({
      type: "product",
      name: name,
      image: image,
      calories: Number(calories),
      protein: Number(protein),
      carbs: Number(carbs),
      fat: Number(fat),
      sugar: Number(sugar),
      brand: brand,
      quantity: quantity,
      barcode: product.code || "",
    });

    closeModal();
    Swal.fire({
      icon: "success",
      title: "Added to Food Log!",
      text: `${name} has been added successfully.`,
      showConfirmButton: false,
      timer: 1000,
      timerProgressBar: true,
    });
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}
function nutritionItem(value, name, color) {
  const styles = {
    emerald: { text: "text-emerald-600", bar: "bg-emerald-500" },
    blue: { text: "text-blue-600", bar: "bg-blue-500" },
    purple: { text: "text-purple-600", bar: "bg-purple-500" },
    orange: { text: "text-orange-600", bar: "bg-orange-500" },
  };
  const s = styles[color] || styles.emerald;
  return `
    <div class="text-center">
      <div class="h-1.5 w-full rounded-full bg-gray-200 mb-2 overflow-hidden">
        <div class="h-full w-full ${s.bar} rounded-full"></div>
      </div>
      <p class="text-lg sm:text-xl font-extrabold ${s.text}">
        ${formatNutrient(value)}g
      </p>
      <p class="text-[11px] sm:text-xs text-gray-500">
        ${name}
      </p>
    </div>
  `;
}
function smallNutritionItem(value, name) {
  return `
    <div class="text-center">
      <p class="text-base sm:text-lg font-semibold text-gray-900">
        ${formatNutrient(value)}g
      </p>
      <p class="text-[11px] sm:text-xs text-gray-500">
        ${name}
      </p>
    </div>
  `;
}

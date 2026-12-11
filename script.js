const STORAGE_KEYS = {
  inventory: "komorebi-inventory-v1",
  favorites: "komorebi-favorites-v1",
  plan: "komorebi-week-plans-v2",
  legacyPlan: "komorebi-week-plan-v1",
  checkedShopping: "komorebi-checked-shopping-v2",
  legacyCheckedShopping: "komorebi-checked-shopping-v1",
  homeItems: "komorebi-home-items-v1",
  household: "komorebi-household-v1",
  allergens: "komorebi-allergens-v1",
  avoidedIngredients: "komorebi-avoided-ingredients-v1",
  purchases: "komorebi-purchases-v1",
  receiptAliases: "komorebi-receipt-aliases-v1",
};

const itemData = window.KOMOREBI_ITEMS;
const priceEstimates = window.KOMOREBI_PRICES;
const seasonalByMonth = window.KOMOREBI_SEASONS;
const ingredientEstimates = Object.fromEntries(
  itemData.items
    .filter((item) => item.amount !== null)
    .map((item) => [item.name, { amount: item.amount, unit: item.unit }]),
);

const ingredientAliases = {
  "卵": ["たまご"],
  "豚こま肉": ["豚肉"],
};

const allergenDefinitions = [
  { id: "egg", label: "卵", matches: ["卵", "たまご", "マヨネーズ"] },
  { id: "milk", label: "乳", matches: ["バター", "チーズ", "牛乳", "生クリーム", "ヨーグルト", "カレールー", "デミグラスソース", "ウインナー"] },
  { id: "wheat", label: "小麦", matches: ["小麦", "そば", "パスタ", "パン粉", "バゲット", "しょうゆ", "醤油", "カレールー", "デミグラスソース"] },
  { id: "buckwheat", label: "そば", matches: ["そば"] },
  { id: "peanut", label: "落花生", matches: ["落花生", "ピーナッツ", "ピーナツ"] },
  { id: "shrimp", label: "えび", matches: ["えび", "海老", "エビ"] },
  { id: "crab", label: "かに", matches: ["かに", "カニ"] },
  { id: "walnut", label: "くるみ", matches: ["くるみ", "クルミ"] },
  { id: "abalone", label: "あわび", matches: ["あわび", "鮑"] },
  { id: "squid", label: "いか", matches: ["いか", "イカ"] },
  { id: "salmon-roe", label: "いくら", matches: ["いくら", "イクラ"] },
  { id: "orange", label: "オレンジ", matches: ["オレンジ"] },
  { id: "cashew", label: "カシューナッツ", matches: ["カシューナッツ", "カシュー"] },
  { id: "kiwi", label: "キウイ", matches: ["キウイ"] },
  { id: "soy", label: "大豆", matches: ["大豆", "豆腐", "みそ", "味噌", "しょうゆ", "醤油", "マヨネーズ", "カレールー", "デミグラスソース", "ウインナー"] },
  { id: "sesame", label: "ごま", matches: ["ごま", "ゴマ", "ねりごま", "練りごま"] },
  { id: "salmon", label: "さけ", matches: ["鮭", "サケ", "サーモン"] },
  { id: "mackerel", label: "さば", matches: ["さば", "サバ", "鯖"] },
  { id: "beef", label: "牛肉", matches: ["牛肉", "合いびき肉", "デミグラスソース"] },
  { id: "chicken", label: "鶏肉", matches: ["鶏"] },
  { id: "banana", label: "バナナ", matches: ["バナナ"] },
  { id: "pork", label: "豚肉", matches: ["豚", "合いびき肉", "ベーコン", "ウインナー"] },
  { id: "macadamia", label: "マカダミアナッツ", matches: ["マカダミア"] },
  { id: "peach", label: "もも", matches: ["もも果汁", "ももピューレ", "もも缶", "桃"], exactMatches: ["もも"] },
  { id: "yam", label: "やまいも", matches: ["やまいも", "山芋", "長芋"] },
  { id: "apple", label: "りんご", matches: ["りんご", "リンゴ", "林檎"] },
  { id: "gelatin", label: "ゼラチン", matches: ["ゼラチン"] },
  { id: "almond", label: "アーモンド", matches: ["アーモンド"] },
];

const recipes = window.KOMOREBI_RECIPES;
const recipeById = new Map(recipes.map((recipe) => [recipe.id, recipe]));
const ingredientIllustrations = Object.fromEntries(
  itemData.items.filter((item) => item.emoji).map((item) => [item.name, item.emoji]),
);
const ingredientImages = Object.fromEntries(
  itemData.items.filter((item) => item.image).map((item) => [item.name, item.image]),
);
const shoppingSections = itemData.sections.map((label) => ({
  label,
  items: itemData.items.filter((item) => item.section === label).map((item) => item.name),
}));
const dayNames = ["月", "火", "水", "木", "金", "土", "日"];

const ingredientForm = document.querySelector("#ingredient-form");
const ingredientInput = document.querySelector("#ingredient-input");
const ingredientQuantity = document.querySelector("#ingredient-quantity");
const ingredientUnit = document.querySelector("#ingredient-unit");
const ingredientList = document.querySelector("#ingredient-list");
const pantryCount = document.querySelector("#pantry-count");
const pantryHint = document.querySelector("#pantry-hint");
const adultCountInput = document.querySelector("#adult-count");
const childCountInput = document.querySelector("#child-count");
const servingNote = document.querySelector("#serving-note");
const weeklyGrid = document.querySelector("#weekly-grid");
const weekRange = document.querySelector("#week-range");
const weekOverview = document.querySelector("#week-overview");
const shoppingWeek = document.querySelector("#shopping-week");
const seasonalMonth = document.querySelector("#seasonal-month");
const seasonalList = document.querySelector("#seasonal-list");
const todayButton = document.querySelector("#today-button");
const shoppingToggle = document.querySelector("#shopping-toggle");
const shoppingList = document.querySelector("#shopping-list");
const shoppingSummary = document.querySelector("#shopping-summary");
const shoppingOwnNote = document.querySelector("#shopping-own-note");
const homeItemsBox = document.querySelector("#home-items");
const homeItemList = document.querySelector("#home-item-list");
const weekStatus = document.querySelector("#week-status");
const prevWeekButton = document.querySelector("#prev-week");
const nextWeekButton = document.querySelector("#next-week");
const copyWeekButton = document.querySelector("#copy-week");
const tabButtons = Array.from(document.querySelectorAll("[role='tab']"));
const allergenSettings = document.querySelector("#allergen-settings");
const planAllergenStatus = document.querySelector("#plan-allergen-status");
const recipeGrid = document.querySelector("#recipe-grid");
const resultsCount = document.querySelector("#results-count");
const noResults = document.querySelector("#no-results");
const searchInput = document.querySelector("#search-input");
const genreFilter = document.querySelector("#genre-filter");
const categoryFilter = document.querySelector("#category-filter");
const occasionFilter = document.querySelector("#occasion-filter");
const stockFilterButtons = document.querySelectorAll("[data-stock-filter]");
const favoritesFilterButton = document.querySelector("#favorites-filter");
const allergenInputs = Array.from(document.querySelectorAll("[data-allergen]"));
const allergenStatus = document.querySelector("#allergen-status");
const customAllergenInput = document.querySelector("#custom-avoid-ingredients");
const customAllergenError = document.querySelector("#custom-allergen-error");

const MAX_NAME_LENGTH = 80;
const MAX_INVENTORY_ITEMS = 200;
const MAX_AVOIDED_INGREDIENTS = 50;
const MAX_QUANTITY = 99999;
const MAX_PURCHASES = 2000;
const MAX_STORE_LENGTH = 40;
const MAX_PURCHASE_YEN = 1000000;
const weightFactors = { g: 1, kg: 1000, ml: 1, L: 1000 };
const inventoryUnits = new Set(Array.from(ingredientUnit.options, (option) => option.value));
const missingEstimateWarnings = new Set();
const proteinTargets = { fish: 2, meat: 3, eggSoy: 2, other: 0 };
const proteinLabels = { fish: "魚介", meat: "肉", eggSoy: "卵・大豆", other: "その他" };
const MIN_WEEK_OFFSET = -8;
const MAX_WEEK_OFFSET = 4;

let inventory = loadInventory();
let favorites = new Set(
  loadStringArray(STORAGE_KEYS.favorites).filter((id) => recipeById.has(id)),
);
let household = loadHousehold();
let selectedAllergens = new Set(
  loadStringArray(STORAGE_KEYS.allergens)
    .filter((id) => allergenDefinitions.some((allergen) => allergen.id === id)),
);
const loadedAvoidIngredients = cleanIngredientNames(
  loadStringArray(STORAGE_KEYS.avoidedIngredients),
  MAX_AVOIDED_INGREDIENTS,
);
let customAvoidIngredients = loadedAvoidIngredients.names;
let stockFilter = "all";
let favoritesOnly = false;
const currentWeekStart = getMondayKey(new Date());
let viewWeekStart = currentWeekStart;
const weekPlans = loadWeekPlans();
const checkedShoppingByWeek = loadCheckedShopping();
let checkedShopping = new Set(checkedShoppingByWeek.get(viewWeekStart) || []);
let homeItems = cleanIngredientNames(loadStringArray(STORAGE_KEYS.homeItems), MAX_INVENTORY_ITEMS).names;
let weeklyPlan = loadViewedPlan();
let purchases = loadPurchases();
let ownPrices = buildOwnPrices();

if (!weekPlans.has(currentWeekStart)) {
  weeklyPlan = createWeeklyPlan();
  saveWeeklyPlan();
}
ensureWeeklyPlanMatchesAllergens();

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? fallback : JSON.parse(saved);
  } catch (error) {
    console.error(`保存データを読み込めませんでした: ${key}`, error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`保存データを書き込めませんでした: ${key}`, error);
  }
}

function loadStringArray(key) {
  const saved = readStorage(key, []);
  return Array.isArray(saved)
    ? saved.filter((value) => typeof value === "string")
    : [];
}

function isValidName(value) {
  return typeof value === "string" && value.trim() !== "" && value.trim().length <= MAX_NAME_LENGTH;
}

function cleanIngredientNames(values, maxCount) {
  const names = [];
  const seen = new Set();
  let rejectedCount = 0;
  values.map((value) => value.trim()).filter(Boolean).forEach((name) => {
    if (seen.has(name)) return;
    seen.add(name);
    if (isValidName(name) && names.length < maxCount) {
      names.push(name);
    } else {
      rejectedCount += 1;
    }
  });
  return { names, rejectedCount };
}

function isValidQuantity(value) {
  return value === null
    || (typeof value === "number" && Number.isFinite(value) && value > 0 && value <= MAX_QUANTITY);
}

function loadInventory() {
  const saved = readStorage(STORAGE_KEYS.inventory, []);
  if (!Array.isArray(saved)) return [];

  const validItems = saved.flatMap((item) => {
    if (isValidName(item)) {
      return [{ name: item.trim(), quantity: null, unit: "g" }];
    }
    if (
      item &&
      isValidName(item.name) &&
      isValidQuantity(item.quantity) &&
      inventoryUnits.has(item.unit)
    ) {
      return [{ name: item.name.trim(), quantity: item.quantity, unit: item.unit }];
    }
    return [];
  });
  const items = validItems.slice(0, MAX_INVENTORY_ITEMS);
  const droppedCount = saved.length - items.length;
  if (droppedCount > 0) {
    console.warn(`保存された食材のうち${droppedCount}件を読み込みませんでした（形式の誤り、または${MAX_INVENTORY_ITEMS}品を超えた分）。`);
  }
  return items;
}

function loadHousehold() {
  const saved = readStorage(STORAGE_KEYS.household, { adults: 2, children: 0 });
  const adults = Number.isInteger(saved && saved.adults) ? Math.min(20, Math.max(0, saved.adults)) : 2;
  const children = Number.isInteger(saved && saved.children) ? Math.min(20, Math.max(0, saved.children)) : 0;
  return adults + children > 0 ? { adults, children } : { adults: 2, children: 0 };
}

function normalizeIngredient(value) {
  return value.trim().toLocaleLowerCase().replace(/\s+/g, "");
}

function getRecipeAllergens(recipe) {
  const ingredients = recipe.ingredients.map(normalizeIngredient);
  return allergenDefinitions.filter((allergen) => {
    const hasMatchingIngredient = allergen.matches.some((match) => {
      const normalizedMatch = normalizeIngredient(match);
      return ingredients.some((ingredient) => ingredient.includes(normalizedMatch));
    });
    const hasExactMatch = (allergen.exactMatches || [])
      .some((match) => ingredients.includes(normalizeIngredient(match)));
    return hasMatchingIngredient || hasExactMatch;
  });
}

function getRecipeAllergenLabels(recipe) {
  return getRecipeAllergens(recipe).map((allergen) => allergen.label);
}

function isRecipeSafe(recipe) {
  const hasSelectedAllergen = getRecipeAllergens(recipe)
    .some((allergen) => selectedAllergens.has(allergen.id));
  const hasAvoidedIngredient = customAvoidIngredients.some((term) => {
    const normalizedTerm = normalizeIngredient(term);
    return recipe.ingredients.some((ingredient) => normalizeIngredient(ingredient).includes(normalizedTerm));
  });
  return !hasSelectedAllergen && !hasAvoidedIngredient;
}

function getAllergenSafeRecipes() {
  return recipes.filter(isRecipeSafe);
}

function getRecipeCourse(recipe) {
  return recipe.course || "main";
}

function getAllergenSafeMains() {
  return getAllergenSafeRecipes().filter((recipe) => getRecipeCourse(recipe) === "main");
}

function pickCourseCandidate(course, mainRecipe, dayIndex) {
  const pool = getAllergenSafeRecipes().filter((recipe) => getRecipeCourse(recipe) === course);
  if (pool.length === 0) return null;
  const mainIngredients = new Set(mainRecipe.ingredients);
  const distinct = pool.filter((recipe) => recipe.ingredients.every((ingredient) => !mainIngredients.has(ingredient)));
  const candidates = distinct.length > 0 ? distinct : pool;
  return candidates[dayIndex % candidates.length];
}

function pickSideDishes(mainRecipe, dayIndex) {
  const soupIncluded = mainRecipe.category === "スープ";
  return {
    side: pickCourseCandidate("side", mainRecipe, dayIndex),
    soup: soupIncluded ? null : pickCourseCandidate("soup", mainRecipe, dayIndex),
    soupIncluded,
  };
}

function groupShoppingItems(items) {
  const fallback = shoppingSections[shoppingSections.length - 1];
  const groups = new Map(shoppingSections.map((section) => [section, []]));
  items.forEach((item) => {
    const section = shoppingSections.find((entry) => entry.items.includes(item.name)) || fallback;
    groups.get(section).push(item);
  });
  return shoppingSections
    .map((section) => ({ label: section.label, items: groups.get(section) }))
    .filter((group) => group.items.length > 0);
}

function createRecipeAllergenNote(recipe) {
  const note = document.createElement("p");
  const detected = getRecipeAllergenLabels(recipe);
  note.className = `recipe-allergen-note${detected.length === 0 ? " is-clear" : ""}`;
  note.title = "レシピに記載された材料名から判定しています。加工品の原材料や製造ラインの混入は含みません。";

  const label = document.createElement("span");
  label.className = "recipe-allergen-label";
  label.textContent = "アレルギー表示：";
  const value = document.createElement("span");
  value.textContent = detected.length > 0 ? detected.join("・") : "材料欄から検出なし";
  note.append(label, value);
  return note;
}

function fillIcon(element, emoji, image) {
  element.textContent = emoji;
  if (!image) return;
  const picture = document.createElement("img");
  picture.alt = "";
  picture.addEventListener("load", () => element.replaceChildren(picture));
  picture.src = image;
}

function createRecipeIllustration(recipe, className) {
  const illustration = document.createElement("div");
  illustration.className = `recipe-illustration ${className}`;
  illustration.dataset.category = recipe.category;
  illustration.setAttribute("aria-hidden", "true");

  const mainIcon = document.createElement("span");
  mainIcon.className = "illustration-main";
  fillIcon(mainIcon, recipe.emoji, recipe.image);

  const ingredients = document.createElement("span");
  ingredients.className = "illustration-ingredients";
  recipe.ingredients.slice(0, 3).forEach((ingredient) => {
    const icon = document.createElement("span");
    fillIcon(icon, ingredientIllustrations[ingredient] || "🌿", ingredientImages[ingredient]);
    ingredients.append(icon);
  });

  illustration.append(mainIcon, ingredients);
  return illustration;
}

function servingFactor() {
  return (household.adults + household.children * 0.6) / 2;
}

function getRequiredAmount(ingredient) {
  if (!Object.hasOwn(ingredientEstimates, ingredient)) {
    if (!missingEstimateWarnings.has(ingredient)) {
      missingEstimateWarnings.add(ingredient);
      console.warn(`分量の目安が登録されていません: ${ingredient}`);
    }
    return null;
  }
  const estimate = ingredientEstimates[ingredient];
  return { amount: estimate.amount * servingFactor(), unit: estimate.unit };
}

function convertAmount(amount, fromUnit, toUnit) {
  if (fromUnit === toUnit) return amount;
  if (fromUnit === "kg" && toUnit === "g") return amount * 1000;
  if (fromUnit === "g" && toUnit === "kg") return amount / 1000;
  if (fromUnit === "L" && toUnit === "ml") return amount * 1000;
  if (fromUnit === "ml" && toUnit === "L") return amount / 1000;
  return null;
}

function getMatchingInventory(ingredient) {
  const names = new Set([
    ingredient,
    ...(ingredientAliases[ingredient] || []),
  ].map(normalizeIngredient));
  return inventory.filter((entry) => names.has(normalizeIngredient(entry.name)));
}

function getInventoryAmount(ingredient, unit) {
  const matchingItems = getMatchingInventory(ingredient);
  if (matchingItems.length === 0) return 0;

  return matchingItems.reduce((total, item) => {
    if (total === Infinity || item.quantity === null) return Infinity;
    if (total === null) return null;
    const converted = convertAmount(item.quantity, item.unit, unit);
    return converted === null ? null : total + converted;
  }, 0);
}

function formatAmount(amount) {
  const rounded = Math.round(amount * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

function getStock(recipe) {
  const missing = recipe.ingredients.filter((ingredient) => {
    const required = getRequiredAmount(ingredient);
    if (!required) return getMatchingInventory(ingredient).length === 0;
    const available = getInventoryAmount(ingredient, required.unit);
    return available !== Infinity && (available === null || available < required.amount);
  });
  return {
    missing,
    matched: recipe.ingredients.length - missing.length,
    ready: missing.length === 0,
  };
}

function getMondayKey(date) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const daysSinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - daysSinceMonday);
  return formatDateKey(monday);
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateFromKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addWeeks(weekKey, count) {
  const date = dateFromKey(weekKey);
  date.setDate(date.getDate() + count * 7);
  return formatDateKey(date);
}

function getWeekOffset(weekKey) {
  const days = (dateFromKey(weekKey) - dateFromKey(currentWeekStart)) / 86400000;
  return Math.round(days / 7);
}

function isValidWeekKey(weekKey) {
  if (typeof weekKey !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(weekKey)) return false;
  const date = dateFromKey(weekKey);
  if (formatDateKey(date) !== weekKey || date.getDay() !== 1) return false;
  const offset = getWeekOffset(weekKey);
  return offset >= MIN_WEEK_OFFSET && offset <= MAX_WEEK_OFFSET;
}

function isMainId(recipeId) {
  const recipe = recipeById.get(recipeId);
  return Boolean(recipe) && getRecipeCourse(recipe) === "main";
}

function cleanPlanIds(ids) {
  if (!Array.isArray(ids) || ids.length !== 7) return null;
  return ids.every((recipeId) => recipeId === null || isMainId(recipeId)) ? [...ids] : null;
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function loadWeekPlans() {
  const plans = new Map();
  const saved = readStorage(STORAGE_KEYS.plan, null);
  if (isPlainObject(saved)) {
    Object.entries(saved).forEach(([weekKey, ids]) => {
      const cleaned = isValidWeekKey(weekKey) ? cleanPlanIds(ids) : null;
      if (cleaned) plans.set(weekKey, cleaned);
    });
    return plans;
  }
  const legacy = readStorage(STORAGE_KEYS.legacyPlan, null);
  const legacyIds = isPlainObject(legacy) && legacy.weekStart === currentWeekStart
    ? cleanPlanIds(legacy.ids)
    : null;
  if (legacyIds) plans.set(currentWeekStart, legacyIds);
  return plans;
}

function loadCheckedShopping() {
  const byWeek = new Map();
  const addWeek = (weekKey, names) => {
    if (!Array.isArray(names)) return;
    const cleaned = cleanIngredientNames(
      names.filter((name) => typeof name === "string"),
      MAX_INVENTORY_ITEMS,
    ).names;
    if (cleaned.length > 0) byWeek.set(weekKey, cleaned);
  };
  const saved = readStorage(STORAGE_KEYS.checkedShopping, null);
  if (isPlainObject(saved)) {
    Object.entries(saved).forEach(([weekKey, names]) => {
      if (isValidWeekKey(weekKey)) addWeek(weekKey, names);
    });
    return byWeek;
  }
  const legacyPlan = readStorage(STORAGE_KEYS.legacyPlan, null);
  if (isPlainObject(legacyPlan) && legacyPlan.weekStart === currentWeekStart) {
    addWeek(currentWeekStart, loadStringArray(STORAGE_KEYS.legacyCheckedShopping));
  }
  return byWeek;
}

function loadViewedPlan() {
  const saved = weekPlans.get(viewWeekStart);
  return saved ? [...saved] : [];
}

function getProtein(recipe) {
  return Object.hasOwn(proteinTargets, recipe.protein) ? recipe.protein : "other";
}

function countPlanBy(planIds, getKey) {
  const counts = new Map();
  planIds.forEach((recipeId) => {
    const recipe = recipeById.get(recipeId);
    if (!recipe) return;
    const key = getKey(recipe);
    counts.set(key, (counts.get(key) || 0) + 1);
  });
  return counts;
}

function recipeScore(recipe, genreCounts, categoryCounts) {
  const stock = getStock(recipe);
  return stock.matched * 2.5
    + (stock.ready ? 1.5 : 0)
    - (genreCounts.get(recipe.genre) || 0) * 0.65
    - (categoryCounts.get(recipe.category) || 0) * 0.25
    + Math.random() * 0.8;
}

function stockScore(recipe) {
  const stock = getStock(recipe);
  return stock.matched * 2 - stock.missing.length * 0.05 + Math.random();
}

function pickBalancedMain(candidates, planIds, scoreOf) {
  if (candidates.length === 0) return null;
  const proteinCounts = countPlanBy(planIds, getProtein);
  const deficitOf = (recipe) => {
    const protein = getProtein(recipe);
    return proteinTargets[protein] - (proteinCounts.get(protein) || 0);
  };
  const fishCandidates = candidates.filter((recipe) => getProtein(recipe) === "fish");
  const fishShort = (proteinCounts.get("fish") || 0) < proteinTargets.fish;
  const pool = fishShort && fishCandidates.length > 0 ? fishCandidates : candidates;
  const bestDeficit = Math.max(...pool.map(deficitOf));
  return pool
    .filter((recipe) => deficitOf(recipe) === bestDeficit)
    .map((recipe) => ({ recipe, score: scoreOf(recipe) }))
    .sort((a, b) => b.score - a.score)[0].recipe;
}

function shuffled(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function getUnusedMains(planIds, recipePool = getAllergenSafeMains()) {
  const usedIds = new Set(planIds.filter(Boolean));
  return recipePool.filter((recipe) => !usedIds.has(recipe.id));
}

function fillPlanDays(plan, dayIndexes, recipePool) {
  shuffled(dayIndexes).forEach((index) => {
    const genreCounts = countPlanBy(plan, (recipe) => recipe.genre);
    const categoryCounts = countPlanBy(plan, (recipe) => recipe.category);
    const chosen = pickBalancedMain(
      getUnusedMains(plan, recipePool),
      plan,
      (recipe) => recipeScore(recipe, genreCounts, categoryCounts),
    );
    plan[index] = chosen ? chosen.id : null;
  });
}

function createWeeklyPlan(recipePool = getAllergenSafeMains()) {
  if (recipePool.length === 0) return [];
  const plan = Array(7).fill(null);
  fillPlanDays(plan, dayNames.map((_, index) => index), recipePool);
  return plan;
}

function ensureWeeklyPlanMatchesAllergens() {
  const safeMains = getAllergenSafeMains();
  if (safeMains.length === 0) {
    if (weeklyPlan.length === 0) return false;
    weeklyPlan = [];
    clearCheckedShopping();
    saveWeeklyPlan();
    return true;
  }

  const keepUndecided = weeklyPlan.length === 7;
  if (!keepUndecided && viewWeekStart !== currentWeekStart) return false;

  const safeIds = new Set(safeMains.map((recipe) => recipe.id));
  const nextPlan = Array(7).fill(null);
  const fillIndexes = [];
  const seenIds = new Set();
  nextPlan.forEach((_, index) => {
    const recipeId = keepUndecided ? weeklyPlan[index] : null;
    if (keepUndecided && recipeId === null) return;
    if (safeIds.has(recipeId) && !seenIds.has(recipeId)) {
      nextPlan[index] = recipeId;
      seenIds.add(recipeId);
    } else {
      fillIndexes.push(index);
    }
  });
  if (fillIndexes.length === 0) return false;

  fillPlanDays(nextPlan, fillIndexes, safeMains);
  weeklyPlan = nextPlan;
  clearCheckedShopping();
  saveWeeklyPlan();
  return true;
}

function pruneWeeks(byWeek) {
  Array.from(byWeek.keys()).forEach((weekKey) => {
    if (!isValidWeekKey(weekKey)) byWeek.delete(weekKey);
  });
}

function saveWeeklyPlan() {
  if (weeklyPlan.length === 7) weekPlans.set(viewWeekStart, [...weeklyPlan]);
  else weekPlans.delete(viewWeekStart);
  pruneWeeks(weekPlans);
  writeStorage(STORAGE_KEYS.plan, Object.fromEntries(weekPlans));
}

function saveCheckedShopping() {
  if (checkedShopping.size > 0) checkedShoppingByWeek.set(viewWeekStart, Array.from(checkedShopping));
  else checkedShoppingByWeek.delete(viewWeekStart);
  pruneWeeks(checkedShoppingByWeek);
  writeStorage(STORAGE_KEYS.checkedShopping, Object.fromEntries(checkedShoppingByWeek));
}

function clearCheckedShopping({ allWeeks = false } = {}) {
  checkedShopping.clear();
  if (allWeeks) checkedShoppingByWeek.clear();
  saveCheckedShopping();
}

function saveHomeItems() {
  writeStorage(STORAGE_KEYS.homeItems, homeItems);
}

function isHomeItem(name) {
  const key = normalizeIngredient(name);
  return homeItems.some((item) => normalizeIngredient(item) === key);
}

function getWeekDates() {
  const monday = dateFromKey(viewWeekStart);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}

function formatShortDate(date) {
  return new Intl.DateTimeFormat("ja-JP", { month: "numeric", day: "numeric" }).format(date);
}

function describeWeekOffset(offset) {
  if (offset === 0) return "今週";
  if (offset === -1) return "先週";
  if (offset === 1) return "来週";
  return offset < 0 ? `${-offset}週前` : `${offset}週後`;
}

function renderSeasonal(month) {
  seasonalMonth.textContent = `${month}月の旬の食材（目安）`;
  seasonalList.replaceChildren(...seasonalByMonth[month].map((name) => {
    const item = document.createElement("li");
    item.textContent = name;
    return item;
  }));
}

function getPriceBasis(unit) {
  return unit === "g" || unit === "ml" ? { key: "weight", per: 100 } : { key: unit, per: 1 };
}

function estimatePrice(ingredient) {
  if (ingredient.amount === null) return null;
  const basis = getPriceBasis(ingredient.unit);
  const own = ownPrices.get(normalizeIngredient(ingredient.name));
  if (own && own.has(basis.key)) {
    const yen = (own.get(basis.key).yen * ingredient.amount) / basis.per;
    return { yen: Math.max(10, Math.round(yen / 10) * 10), own: true };
  }
  if (!Object.hasOwn(priceEstimates, ingredient.name)) return null;
  const { yen, per } = priceEstimates[ingredient.name];
  return { yen: Math.max(10, Math.round((yen * ingredient.amount) / per / 10) * 10), own: false };
}

function updateWeekRange() {
  const dates = getWeekDates();
  const offset = getWeekOffset(viewWeekStart);
  weekRange.textContent = `${describeWeekOffset(offset)} · ${formatShortDate(dates[0])}（月）〜 ${formatShortDate(dates[6])}（日） · 大人${household.adults}人、子ども${household.children}人分`;
  shoppingWeek.textContent = `${describeWeekOffset(offset)}（${formatShortDate(dates[0])}〜${formatShortDate(dates[6])}）の買い物リストです。`;
  renderSeasonal(dates[3].getMonth() + 1);
  prevWeekButton.disabled = offset <= MIN_WEEK_OFFSET;
  nextWeekButton.disabled = offset >= MAX_WEEK_OFFSET;
  copyWeekButton.disabled = !weekPlans.has(addWeeks(viewWeekStart, -1));
}

function createAvailabilityLabel(recipe, compact) {
  const stock = getStock(recipe);
  const label = document.createElement("span");
  label.className = `availability${stock.ready ? "" : " needs-shopping"}`;
  if (stock.ready) {
    label.textContent = "冷蔵庫の食材で作れます";
  } else {
    label.textContent = compact
      ? `あと${stock.missing.length}品`
      : `買い足し：${stock.missing.join("、")}`;
  }
  return label;
}

function renderPantry() {
  ingredientList.replaceChildren();
  pantryCount.textContent = `${inventory.length} 品`;
  adultCountInput.value = String(household.adults);
  childCountInput.value = String(household.children);

  if (inventory.length === 0) {
    pantryHint.textContent = "食材名を入力してください。量は任意です。量を入力せず、食材名を「、」やカンマで区切って追加することもできます。";
    return;
  }

  inventory.forEach((ingredient) => {
    const item = document.createElement("li");
    item.className = "ingredient-chip";
    const text = document.createElement("span");
    text.textContent = ingredient.name;
    if (ingredient.quantity !== null) {
      const quantity = document.createElement("span");
      quantity.className = "ingredient-amount";
      quantity.textContent = `${formatAmount(ingredient.quantity)} ${ingredient.unit}`;
      text.append(quantity);
    }
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "ingredient-remove";
    removeButton.setAttribute("aria-label", `${ingredient.name}を削除`);
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => removeIngredient(ingredient.name));
    item.append(text, removeButton);
    ingredientList.append(item);
  });

  pantryHint.textContent = "量が未入力の食材は必要分があるものとして計算します。献立と単位が異なる量は差し引きません。";
}

function createIngredientEstimateDetails(recipe) {
  const details = document.createElement("details");
  details.className = "ingredient-estimates";
  const summary = document.createElement("summary");
  summary.textContent = "材料の目安を見る";
  const list = document.createElement("ul");

  recipe.ingredients.forEach((ingredient) => {
    const required = getRequiredAmount(ingredient);
    const item = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = ingredient;
    const amount = document.createElement("span");
    amount.textContent = required ? `約${formatAmount(required.amount)} ${required.unit}` : "目安なし";
    item.append(name, amount);
    list.append(item);
  });

  details.append(summary, list);
  return details;
}

function createMetaPill(text, extraClass = "") {
  const pill = document.createElement("span");
  pill.className = `meta-pill${extraClass}`;
  pill.textContent = text;
  return pill;
}

function getAlternativeMains(recipe, unusedMains) {
  const protein = getProtein(recipe);
  return unusedMains
    .map((candidate, order) => ({
      candidate,
      order,
      sameProtein: getProtein(candidate) === protein ? 1 : 0,
      matched: getStock(candidate).matched,
    }))
    .sort((a, b) => b.sameProtein - a.sameProtein || b.matched - a.matched || a.order - b.order)
    .slice(0, 3)
    .map((entry) => entry.candidate);
}

function createAlternatives(recipe, index, unusedMains) {
  const alternatives = getAlternativeMains(recipe, unusedMains);
  if (alternatives.length === 0) return null;
  const group = document.createElement("div");
  group.className = "day-alternatives";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", `${dayNames[index]}曜日の代わりの案`);
  const label = document.createElement("p");
  label.className = "day-alternatives-label";
  label.setAttribute("aria-hidden", "true");
  label.textContent = "代わりの案";
  group.append(label);
  alternatives.forEach((alternative) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "alternative-button";
    button.dataset.altIndex = String(index);
    button.dataset.altId = alternative.id;
    button.textContent = alternative.name;
    button.setAttribute("aria-label", `${dayNames[index]}曜日を${alternative.name}にする`);
    group.append(button);
  });
  return group;
}

function getEmptyPlanMessage() {
  return getAllergenSafeMains().length === 0
    ? "選択したアレルゲン・食材条件に合う料理がありません。設定を見直してください。"
    : "この週の献立はまだありません。「この人数で献立を提案」か「前の週を写す」で作れます。";
}

function renderWeeklyPlan() {
  weeklyGrid.replaceChildren();
  if (weeklyPlan.length === 0) {
    const empty = document.createElement("p");
    empty.className = "weekly-empty";
    empty.textContent = getEmptyPlanMessage();
    weeklyGrid.append(empty);
    return;
  }

  const dates = getWeekDates();
  const todayIndex = getTodayIndex();
  const unusedMains = getUnusedMains(weeklyPlan);

  weeklyPlan.forEach((recipeId, index) => {
    const recipe = recipeId === null ? null : recipeById.get(recipeId);
    const isToday = index === todayIndex;

    const card = document.createElement("article");
    card.className = `day-card${isToday ? " is-today" : ""}${recipe ? "" : " is-undecided"}`;
    card.id = `day-card-${index}`;
    card.tabIndex = -1;
    if (isToday) card.setAttribute("aria-current", "date");

    const topLine = document.createElement("div");
    topLine.className = "day-topline";
    const day = document.createElement("span");
    day.className = "day-name";
    day.textContent = `${dayNames[index]}曜日`;
    const date = document.createElement("span");
    date.textContent = formatShortDate(dates[index]);
    topLine.append(day, date);
    if (isToday) {
      const badge = document.createElement("span");
      badge.className = "today-badge";
      badge.textContent = "今日";
      topLine.append(badge);
    }

    const actions = document.createElement("div");
    actions.className = "day-actions";
    const swapButton = document.createElement("button");
    swapButton.type = "button";
    swapButton.className = "swap-button";
    swapButton.dataset.swapIndex = String(index);
    swapButton.disabled = unusedMains.length === 0;

    if (!recipe) {
      const title = document.createElement("h3");
      title.className = "day-undecided-title";
      title.textContent = "未定";
      const note = document.createElement("p");
      note.className = "day-undecided-note";
      note.textContent = swapButton.disabled
        ? "条件に合う料理を、ほかの日ですべて使っています。"
        : "この日の料理はまだ決まっていません。";
      swapButton.textContent = "料理を決める";
      swapButton.setAttribute("aria-label", `${dayNames[index]}曜日の料理を決める`);
      actions.append(swapButton);
      card.append(topLine, title, note, actions);
      weeklyGrid.append(card);
      return;
    }

    const mainDish = document.createElement("div");
    mainDish.className = "day-main-dish";
    const courseLabel = document.createElement("span");
    courseLabel.className = "course-label";
    courseLabel.textContent = "主菜";
    const title = document.createElement("h3");
    title.textContent = recipe.name;
    const meta = document.createElement("div");
    meta.className = "day-meta";
    meta.append(
      createMetaPill(recipe.genre),
      createMetaPill(proteinLabels[getProtein(recipe)], " is-protein"),
      createMetaPill(`${recipe.minutes}分`),
    );
    const allergenCount = getRecipeAllergens(recipe).length;
    if (allergenCount > 0) meta.append(createMetaPill(`アレルゲン${allergenCount}品目`, " is-allergen"));
    mainDish.append(courseLabel, title, meta);

    swapButton.textContent = "↻ 別の料理にする";
    swapButton.setAttribute("aria-label", `${dayNames[index]}曜日の料理を変更`);
    const clearButton = document.createElement("button");
    clearButton.type = "button";
    clearButton.className = "clear-button";
    clearButton.dataset.clearIndex = String(index);
    clearButton.textContent = "未定にする";
    clearButton.setAttribute("aria-label", `${dayNames[index]}曜日を未定にする`);
    actions.append(swapButton, clearButton);
    const alternatives = createAlternatives(recipe, index, unusedMains);
    if (alternatives) actions.append(alternatives);

    card.append(
      topLine,
      createRecipeIllustration(recipe, "weekly-illustration"),
      mainDish,
      createDaySlots(recipe, index),
      createRecipeAllergenNote(recipe),
      createIngredientEstimateDetails(recipe),
      createAvailabilityLabel(recipe, true),
      actions,
    );
    weeklyGrid.append(card);
  });
}

function createDaySlots(mainRecipe, dayIndex) {
  const { side, soup, soupIncluded } = pickSideDishes(mainRecipe, dayIndex);
  const slots = document.createElement("dl");
  slots.className = "day-slots";

  const addSlot = (label, text) => {
    const term = document.createElement("dt");
    term.textContent = label;
    const detail = document.createElement("dd");
    detail.textContent = text;
    slots.append(term, detail);
  };
  const describe = (recipe) => {
    if (!recipe) return "条件に合う候補なし";
    const allergens = getRecipeAllergenLabels(recipe);
    return allergens.length > 0 ? `${recipe.name}（${allergens.join("・")}）` : recipe.name;
  };

  addSlot("副菜", describe(side));
  addSlot("汁物", soupIncluded ? "主菜が兼ねる" : describe(soup));

  const note = document.createElement("p");
  note.className = "day-slots-note";
  note.textContent = "候補・買い物リストには入りません";
  const wrapper = document.createElement("div");
  wrapper.className = "day-slots-wrap";
  wrapper.append(slots, note);
  return wrapper;
}

function getTodayIndex() {
  return getWeekDates().findIndex((date) => formatDateKey(date) === formatDateKey(new Date()));
}

function focusDayCard(index) {
  const card = document.querySelector(`#day-card-${index}`);
  if (card) card.focus({ preventScroll: true });
}

function jumpToDay(index) {
  const card = document.querySelector(`#day-card-${index}`);
  if (!card) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  card.focus({ preventScroll: true });
}

function renderWeekOverview() {
  weekOverview.replaceChildren();
  const todayIndex = getTodayIndex();
  todayButton.disabled = viewWeekStart === currentWeekStart && weeklyPlan.length === 0;
  weekOverview.hidden = weeklyPlan.length === 0;
  if (weeklyPlan.length === 0) return;

  const dates = getWeekDates();
  weeklyPlan.forEach((recipeId, index) => {
    const recipe = recipeId === null ? null : recipeById.get(recipeId);
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = `overview-day${index === todayIndex ? " is-today" : ""}${recipe ? "" : " is-undecided"}`;
    button.dataset.jumpIndex = String(index);
    if (index === todayIndex) button.setAttribute("aria-current", "date");

    const day = document.createElement("span");
    day.className = "overview-date";
    day.textContent = `${dayNames[index]} ${formatShortDate(dates[index])}`;
    const name = document.createElement("span");
    name.className = "overview-name";
    name.textContent = recipe ? recipe.name : "未定";
    button.append(day, name);
    if (recipe) {
      const meta = document.createElement("span");
      meta.className = "overview-meta";
      meta.textContent = `${recipe.genre}・${proteinLabels[getProtein(recipe)]}`;
      button.append(meta);
    }
    item.append(button);
    weekOverview.append(item);
  });
}

function collectShoppingItems() {
  const requiredByIngredient = new Map();
  weeklyPlan.forEach((recipeId) => {
    const recipe = recipeById.get(recipeId);
    if (!recipe) return;
    recipe.ingredients.forEach((ingredient) => {
      const key = normalizeIngredient(ingredient);
      const required = getRequiredAmount(ingredient);
      const total = requiredByIngredient.get(key);
      if (!total) {
        requiredByIngredient.set(key, required
          ? { name: ingredient, amount: required.amount, unit: required.unit }
          : { name: ingredient, amount: null, unit: null });
      } else if (required && total.amount !== null) {
        total.amount += required.amount;
      }
    });
  });

  return Array.from(requiredByIngredient.values()).flatMap((required) => {
    if (required.amount === null) {
      return getMatchingInventory(required.name).length === 0 ? [required] : [];
    }
    const available = getInventoryAmount(required.name, required.unit);
    if (available === Infinity) return [];
    const amountToBuy = available === null
      ? required.amount
      : Math.max(0, required.amount - available);
    return amountToBuy > 0
      ? [{ ...required, amount: amountToBuy }]
      : [];
  });
}

function updateShoppingSummary(items) {
  if (items.length === 0) {
    shoppingSummary.textContent = "";
    shoppingOwnNote.hidden = true;
    return;
  }
  const listed = items.filter((ingredient) => !isHomeItem(ingredient.name));
  const checkedCount = listed.filter((ingredient) => checkedShopping.has(normalizeIngredient(ingredient.name))).length;
  const parts = [`全${listed.length}品`, `残り${listed.length - checkedCount}品`, `チェック済み${checkedCount}品`];
  const homeCount = items.length - listed.length;
  if (homeCount > 0) parts.push(`家にある物${homeCount}品（除外）`);
  const prices = listed.map(estimatePrice).filter(Boolean);
  shoppingOwnNote.hidden = !prices.some((price) => price.own);
  const total = prices.reduce((sum, price) => sum + price.yen, 0);
  if (total > 0) parts.push(`合計 約${total}円（目安）`);
  shoppingSummary.textContent = parts.join("・");
}

function renderHomeItems() {
  homeItemList.replaceChildren();
  homeItemsBox.hidden = homeItems.length === 0;
  homeItems.forEach((name) => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = name;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "home-restore-button";
    button.dataset.restoreName = name;
    button.textContent = "戻す";
    button.setAttribute("aria-label", `${name}を買い物リストに戻す`);
    item.append(text, button);
    homeItemList.append(item);
  });
}

function appendShoppingMessage(text) {
  const message = document.createElement("li");
  message.className = "shopping-empty";
  message.textContent = text;
  shoppingList.append(message);
}

function renderShoppingList() {
  shoppingList.replaceChildren();
  renderHomeItems();
  if (weeklyPlan.length === 0) {
    shoppingSummary.textContent = "";
    shoppingOwnNote.hidden = true;
    appendShoppingMessage(getAllergenSafeMains().length === 0
      ? "避けたい食材の設定に合う献立がありません。設定を見直してください。"
      : "この週の献立がまだないため、買い足すものはありません。");
    return;
  }

  const items = collectShoppingItems();
  updateShoppingSummary(items);
  const listed = items.filter((ingredient) => !isHomeItem(ingredient.name));

  if (listed.length === 0) {
    if (items.length > 0) {
      appendShoppingMessage("買い足すものは、すべて「家にある物」にしました。");
    } else if (weeklyPlan.every((recipeId) => recipeId === null)) {
      appendShoppingMessage("献立が未定のため、買い足すものはありません。");
    } else {
      appendShoppingMessage("この週の献立は、冷蔵庫の食材で作れそうです。");
    }
    return;
  }

  groupShoppingItems(listed).forEach((group) => {
    const section = document.createElement("li");
    section.className = "shopping-section";
    const heading = document.createElement("h3");
    heading.className = "shopping-section-title";
    const count = document.createElement("span");
    count.className = "shopping-section-count";
    count.textContent = `${group.items.length}品`;
    heading.append(group.label, " ", count);
    const list = document.createElement("ul");
    list.className = "shopping-section-list";
    group.items.forEach((ingredient) => list.append(createShoppingItem(ingredient)));
    section.append(heading, list);
    shoppingList.append(section);
  });
}

function createShoppingItem(ingredient) {
  const item = document.createElement("li");
  item.className = "shopping-row";
  const label = document.createElement("label");
  label.className = "shopping-item";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = checkedShopping.has(normalizeIngredient(ingredient.name));
  const text = document.createElement("span");
  text.textContent = ingredient.amount === null
    ? `${ingredient.name}　量の目安なし`
    : `${ingredient.name}　約${formatAmount(ingredient.amount)} ${ingredient.unit}`;
  if (checkbox.checked) label.classList.add("is-checked");
  checkbox.addEventListener("change", () => {
    const key = normalizeIngredient(ingredient.name);
    if (checkbox.checked) checkedShopping.add(key);
    else checkedShopping.delete(key);
    saveCheckedShopping();
    label.classList.toggle("is-checked", checkbox.checked);
    updateShoppingSummary(collectShoppingItems());
  });
  label.append(checkbox, text);
  const price = estimatePrice(ingredient);
  if (price !== null) {
    const priceTag = document.createElement("span");
    priceTag.className = price.own ? "price-tag is-own" : "price-tag";
    priceTag.textContent = price.own ? `約${price.yen}円（記録）` : `約${price.yen}円`;
    label.append(priceTag);
  }

  const homeButton = document.createElement("button");
  homeButton.type = "button";
  homeButton.className = "home-item-button";
  homeButton.dataset.homeName = ingredient.name;
  homeButton.textContent = "家にある";
  homeButton.setAttribute("aria-label", `${ingredient.name}を家にある物にする`);
  item.append(label, homeButton);
  return item;
}

function renderPlanAndShopping() {
  updateWeekRange();
  renderWeekOverview();
  renderWeeklyPlan();
  renderShoppingList();
}

function removeIngredient(ingredient) {
  inventory = inventory.filter((item) => normalizeIngredient(item.name) !== normalizeIngredient(ingredient));
  clearCheckedShopping({ allWeeks: true });
  writeStorage(STORAGE_KEYS.inventory, inventory);
  renderPantry();
  renderPlanAndShopping();
  renderRecipes();
}

function getVisibleRecipes() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  return recipes.filter((recipe) => {
    if (!isRecipeSafe(recipe)) return false;
    const stock = getStock(recipe);
    if (genreFilter.value !== "all" && recipe.genre !== genreFilter.value) return false;
    if (categoryFilter.value !== "all" && recipe.category !== categoryFilter.value) return false;
    if (occasionFilter.value !== "all" && !recipe.tags.includes(occasionFilter.value)) return false;
    if (stockFilter === "ready" && !stock.ready) return false;
    if (stockFilter === "buy" && stock.ready) return false;
    if (favoritesOnly && !favorites.has(recipe.id)) return false;
    if (query) {
      const searchable = [
        recipe.name,
        recipe.genre,
        recipe.category,
        recipe.description,
        ...recipe.ingredients,
        ...recipe.tags,
      ].join(" ").toLocaleLowerCase();
      if (!searchable.includes(query)) return false;
    }
    return true;
  });
}

function createRecipeCard(recipe) {
  const stock = getStock(recipe);
  const card = document.createElement("article");
  card.className = "recipe-card";

  const top = document.createElement("div");
  top.className = "recipe-card-top";

  const favoriteButton = document.createElement("button");
  favoriteButton.type = "button";
  favoriteButton.className = `favorite-button${favorites.has(recipe.id) ? " is-favorite" : ""}`;
  favoriteButton.setAttribute("aria-label", favorites.has(recipe.id) ? `${recipe.name}をお気に入りから削除` : `${recipe.name}をお気に入りに追加`);
  favoriteButton.setAttribute("aria-pressed", String(favorites.has(recipe.id)));
  favoriteButton.textContent = favorites.has(recipe.id) ? "♥" : "♡";
  favoriteButton.addEventListener("click", () => toggleFavorite(recipe.id));
  top.append(createRecipeIllustration(recipe, "catalog-illustration"), favoriteButton);

  const tags = document.createElement("div");
  tags.className = "recipe-tags";
  [recipe.genre, recipe.category, ...recipe.tags.slice(0, 1)].forEach((value) => {
    const tag = document.createElement("span");
    tag.className = "recipe-tag";
    tag.textContent = value;
    tags.append(tag);
  });

  const title = document.createElement("h3");
  title.textContent = recipe.name;
  const description = document.createElement("p");
  description.className = "recipe-description";
  description.textContent = recipe.description;
  const allergenNote = createRecipeAllergenNote(recipe);

  const bottom = document.createElement("div");
  bottom.className = "recipe-card-bottom";
  const time = document.createElement("span");
  time.className = "recipe-time";
  time.textContent = `◷ ${recipe.minutes}分`;
  const availability = document.createElement("span");
  availability.className = `recipe-availability${stock.ready ? "" : " needs-shopping"}`;
  availability.textContent = stock.ready ? "食材そろっています" : `あと ${stock.missing.length} 品`;
  availability.title = stock.ready ? "登録した食材ですべて作れます" : `買い足し：${stock.missing.join("、")}`;
  bottom.append(time, availability);

  card.append(top, tags, title, description, allergenNote, createIngredientEstimateDetails(recipe), bottom);
  return card;
}

function renderRecipes() {
  const visibleRecipes = getVisibleRecipes();
  recipeGrid.replaceChildren();
  visibleRecipes.forEach((recipe) => recipeGrid.append(createRecipeCard(recipe)));
  resultsCount.textContent = `${visibleRecipes.length} 品`;
  noResults.hidden = visibleRecipes.length > 0;
  recipeGrid.hidden = visibleRecipes.length === 0;
}

function toggleFavorite(recipeId) {
  if (favorites.has(recipeId)) favorites.delete(recipeId);
  else favorites.add(recipeId);
  writeStorage(STORAGE_KEYS.favorites, Array.from(favorites));
  renderRecipes();
}

function updateStockFilters(activeButton) {
  stockFilterButtons.forEach((button) => {
    const active = button === activeButton;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function updateAllergenStatus() {
  const selectionCount = selectedAllergens.size + customAvoidIngredients.length;
  allergenStatus.textContent = selectionCount > 0 ? `${selectionCount}件を除外中` : "未設定";
  allergenStatus.classList.toggle("is-active", selectionCount > 0);
  planAllergenStatus.textContent = allergenStatus.textContent;
  planAllergenStatus.classList.toggle("is-active", selectionCount > 0);
}

function showCustomAvoidIngredients(rejectedCount) {
  customAllergenInput.value = customAvoidIngredients.join("、");
  customAllergenError.textContent = rejectedCount > 0
    ? `${rejectedCount}件は除外に使えていません。1件は${MAX_NAME_LENGTH}字まで、合計${MAX_AVOIDED_INGREDIENTS}件までです。`
    : "";
}

function updateAllergenPreferences() {
  selectedAllergens = new Set(
    allergenInputs
      .filter((input) => input.checked)
      .map((input) => input.dataset.allergen),
  );
  const avoidIngredients = cleanIngredientNames(
    customAllergenInput.value.split(/[,、，\n]/),
    MAX_AVOIDED_INGREDIENTS,
  );
  customAvoidIngredients = avoidIngredients.names;

  writeStorage(STORAGE_KEYS.allergens, Array.from(selectedAllergens));
  writeStorage(STORAGE_KEYS.avoidedIngredients, customAvoidIngredients);
  showCustomAvoidIngredients(avoidIngredients.rejectedCount);
  allergenInputs.forEach((input) => {
    input.closest(".allergen-option").classList.toggle("is-selected", input.checked);
  });
  updateAllergenStatus();
  ensureWeeklyPlanMatchesAllergens();
  renderPlanAndShopping();
  renderRecipes();
}

ingredientForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const entries = ingredientInput.value
    .split(/[,、，\n]/)
    .map((value) => value.trim())
    .filter(Boolean);
  if (entries.length === 0) {
    ingredientInput.focus();
    return;
  }

  const quantity = ingredientQuantity.value === "" ? null : Number(ingredientQuantity.value);
  if (quantity !== null && (!Number.isFinite(quantity) || quantity <= 0 || !ingredientQuantity.checkValidity())) {
    ingredientQuantity.reportValidity();
    return;
  }
  if (quantity !== null && entries.length > 1) {
    pantryHint.textContent = "量を入力するときは、食材を1つずつ登録してください。";
    ingredientInput.focus();
    return;
  }

  let addedCount = 0;
  let updatedCount = 0;
  let skippedCount = 0;
  entries.forEach((entry) => {
    const key = normalizeIngredient(entry);
    const existing = inventory.find((item) => normalizeIngredient(item.name) === key);
    if (!existing && inventory.length >= MAX_INVENTORY_ITEMS) {
      skippedCount += 1;
    } else if (!existing) {
      inventory.push({ name: entry, quantity, unit: ingredientUnit.value });
      addedCount += 1;
    } else if (quantity !== null) {
      existing.quantity = quantity;
      existing.unit = ingredientUnit.value;
      updatedCount += 1;
    }
  });

  writeStorage(STORAGE_KEYS.inventory, inventory);
  if (addedCount > 0 || updatedCount > 0) clearCheckedShopping({ allWeeks: true });
  renderPantry();
  renderPlanAndShopping();
  renderRecipes();
  if (skippedCount > 0 && addedCount > 0) {
    pantryHint.textContent = `${addedCount}品を追加しました。登録できる食材は${MAX_INVENTORY_ITEMS}品までのため、残りの${skippedCount}品は追加できませんでした。`;
  } else if (skippedCount > 0) {
    pantryHint.textContent = `登録できる食材は${MAX_INVENTORY_ITEMS}品までです。使い切った食材を削除してください。`;
  } else if (addedCount === 0 && updatedCount === 0) {
    pantryHint.textContent = "入力した食材はすでに登録されています。";
  } else if (addedCount > 0 && updatedCount > 0) {
    pantryHint.textContent = `${addedCount}品を追加し、${updatedCount}品の量を更新しました。`;
  } else if (updatedCount > 0) {
    pantryHint.textContent = `${updatedCount}品の量を更新しました。`;
  } else if (addedCount > 1) {
    pantryHint.textContent = `${addedCount}品の食材を追加しました。献立の「買い足し」表示も更新しました。`;
  } else {
    pantryHint.textContent = "食材を追加しました。献立の「買い足し」表示も更新しました。";
  }
  ingredientForm.reset();
  ingredientInput.focus();
});

function updateHouseholdFromInputs() {
  const adults = Number(adultCountInput.value);
  const children = Number(childCountInput.value);
  const validCounts = Number.isInteger(adults)
    && Number.isInteger(children)
    && adults >= 0
    && children >= 0
    && adults <= 20
    && children <= 20
    && adults + children > 0;

  if (!validCounts) {
    servingNote.textContent = "人数は0〜20人で入力し、大人か子どものどちらかを1人以上にしてください。";
    servingNote.classList.add("is-error");
    return false;
  }

  const householdChanged = household.adults !== adults || household.children !== children;
  household = { adults, children };
  writeStorage(STORAGE_KEYS.household, household);
  if (householdChanged) clearCheckedShopping({ allWeeks: true });
  servingNote.textContent = "分量は大人1人＝1人分、子ども1人＝約0.6人分で計算します。";
  servingNote.classList.remove("is-error");
  renderPlanAndShopping();
  renderRecipes();
  return true;
}

adultCountInput.addEventListener("change", updateHouseholdFromInputs);
childCountInput.addEventListener("change", updateHouseholdFromInputs);

document.querySelector("#generate-plan").addEventListener("click", () => {
  if (!updateHouseholdFromInputs()) return;
  weeklyPlan = createWeeklyPlan();
  clearCheckedShopping();
  saveWeeklyPlan();
  weekStatus.textContent = "";
  renderPlanAndShopping();
});

function parseDayIndex(rawIndex) {
  if (!/^[0-6]$/.test(rawIndex)) return -1;
  const index = Number(rawIndex);
  return index < weeklyPlan.length ? index : -1;
}

weeklyGrid.addEventListener("click", (event) => {
  const clearButton = event.target.closest("[data-clear-index]");
  if (clearButton) {
    const index = parseDayIndex(clearButton.dataset.clearIndex);
    if (index === -1) return;
    weeklyPlan[index] = null;
    clearCheckedShopping();
    saveWeeklyPlan();
    renderPlanAndShopping();
    focusDayCard(index);
    return;
  }

  const alternativeButton = event.target.closest("[data-alt-id]");
  if (alternativeButton) {
    const index = parseDayIndex(alternativeButton.dataset.altIndex);
    const recipeId = alternativeButton.dataset.altId;
    const isAvailable = getUnusedMains(weeklyPlan).some((recipe) => recipe.id === recipeId);
    if (index === -1 || !isAvailable) return;
    weeklyPlan[index] = recipeId;
    clearCheckedShopping();
    saveWeeklyPlan();
    renderPlanAndShopping();
    focusDayCard(index);
    return;
  }

  const button = event.target.closest("[data-swap-index]");
  if (!button) return;

  const index = parseDayIndex(button.dataset.swapIndex);
  if (index === -1) return;
  const candidates = getUnusedMains(weeklyPlan);
  if (candidates.length === 0) return;
  const current = weeklyPlan[index] === null ? null : recipeById.get(weeklyPlan[index]);
  let chosen;
  if (current) {
    const sameProtein = candidates.filter((recipe) => getProtein(recipe) === getProtein(current));
    chosen = (sameProtein.length > 0 ? sameProtein : candidates)
      .map((recipe) => ({ recipe, score: stockScore(recipe) }))
      .sort((a, b) => b.score - a.score)[0].recipe;
  } else {
    const otherDays = weeklyPlan.map((recipeId, dayIndex) => (dayIndex === index ? null : recipeId));
    chosen = pickBalancedMain(candidates, otherDays, stockScore);
  }
  weeklyPlan[index] = chosen.id;
  clearCheckedShopping();
  saveWeeklyPlan();
  renderPlanAndShopping();
  focusDayCard(index);
});

weekOverview.addEventListener("click", (event) => {
  const button = event.target.closest("[data-jump-index]");
  if (!button) return;
  jumpToDay(Number(button.dataset.jumpIndex));
});

function showWeek(weekKey) {
  viewWeekStart = weekKey;
  weeklyPlan = loadViewedPlan();
  checkedShopping = new Set(checkedShoppingByWeek.get(viewWeekStart) || []);
  ensureWeeklyPlanMatchesAllergens();
  weekStatus.textContent = "";
  renderPlanAndShopping();
}

function moveWeek(count, button, otherButton) {
  if (button.disabled) return;
  showWeek(addWeeks(viewWeekStart, count));
  if (button.disabled) otherButton.focus();
}

prevWeekButton.addEventListener("click", () => moveWeek(-1, prevWeekButton, nextWeekButton));
nextWeekButton.addEventListener("click", () => moveWeek(1, nextWeekButton, prevWeekButton));

copyWeekButton.addEventListener("click", () => {
  const previousPlan = weekPlans.get(addWeeks(viewWeekStart, -1));
  if (!previousPlan) return;
  if (weeklyPlan.some(Boolean) && !window.confirm("この週の献立を、前の週の内容で置き換えますか？")) return;
  weeklyPlan = [...previousPlan];
  clearCheckedShopping();
  saveWeeklyPlan();
  const adjusted = ensureWeeklyPlanMatchesAllergens();
  weekStatus.textContent = adjusted
    ? "前の週の献立を写しました。避けたい食材の設定に合わない日は、別の料理にしました。"
    : "前の週の献立を写しました。";
  renderPlanAndShopping();
});

todayButton.addEventListener("click", () => {
  if (viewWeekStart !== currentWeekStart) showWeek(currentWeekStart);
  const todayIndex = getTodayIndex();
  if (todayIndex !== -1) jumpToDay(todayIndex);
});

function selectTab(tab, { focus = false } = {}) {
  tabButtons.forEach((button) => {
    const selected = button === tab;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    document.getElementById(button.getAttribute("aria-controls")).hidden = !selected;
  });
  if (focus) tab.focus();
  const tabList = tab.closest("[role='tablist']");
  if (tabList.getBoundingClientRect().top < 0) tabList.scrollIntoView({ block: "start" });
}

tabButtons.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    const targets = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabButtons.length - 1 };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    const nextIndex = (targets[event.key] + tabButtons.length) % tabButtons.length;
    selectTab(tabButtons[nextIndex], { focus: true });
  });
});

shoppingToggle.addEventListener("click", () => {
  selectTab(document.querySelector("#tab-shopping"), { focus: true });
});

document.querySelector("#open-allergen-settings").addEventListener("click", () => {
  selectTab(document.querySelector("#tab-explore"));
  allergenSettings.open = true;
  const summary = allergenSettings.querySelector("summary");
  summary.scrollIntoView({ block: "start" });
  summary.focus({ preventScroll: true });
});

shoppingList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-home-name]");
  if (!button) return;
  const name = button.dataset.homeName;
  if (isHomeItem(name) || homeItems.length >= MAX_INVENTORY_ITEMS) return;
  homeItems.push(name);
  saveHomeItems();
  renderShoppingList();
  shoppingSummary.focus();
});

homeItemList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-restore-name]");
  if (!button) return;
  const key = normalizeIngredient(button.dataset.restoreName);
  homeItems = homeItems.filter((item) => normalizeIngredient(item) !== key);
  saveHomeItems();
  renderShoppingList();
  shoppingSummary.focus();
});

[searchInput, genreFilter, categoryFilter, occasionFilter].forEach((control) => {
  control.addEventListener("input", renderRecipes);
  control.addEventListener("change", renderRecipes);
});

stockFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    stockFilter = button.dataset.stockFilter;
    updateStockFilters(button);
    renderRecipes();
  });
});

favoritesFilterButton.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  favoritesFilterButton.classList.toggle("is-active", favoritesOnly);
  favoritesFilterButton.setAttribute("aria-pressed", String(favoritesOnly));
  renderRecipes();
});

allergenInputs.forEach((input) => {
  input.checked = selectedAllergens.has(input.dataset.allergen);
  input.closest(".allergen-option").classList.toggle("is-selected", input.checked);
  input.addEventListener("change", updateAllergenPreferences);
});
showCustomAvoidIngredients(loadedAvoidIngredients.rejectedCount);
customAllergenInput.addEventListener("change", updateAllergenPreferences);
updateAllergenStatus();

document.querySelector("#reset-filters").addEventListener("click", () => {
  searchInput.value = "";
  genreFilter.value = "all";
  categoryFilter.value = "all";
  occasionFilter.value = "all";
  stockFilter = "all";
  favoritesOnly = false;
  favoritesFilterButton.classList.remove("is-active");
  favoritesFilterButton.setAttribute("aria-pressed", "false");
  updateStockFilters(document.querySelector('[data-stock-filter="all"]'));
  renderRecipes();
});

// ---- 記録タブ（買った物の記録・自分の価格メモ）。データは localStorage だけに置く ----

const ledgerForm = document.querySelector("#ledger-form");
const ledgerDate = document.querySelector("#ledger-date");
const ledgerItem = document.querySelector("#ledger-item");
const ledgerAmount = document.querySelector("#ledger-amount");
const ledgerQuantity = document.querySelector("#ledger-quantity");
const ledgerUnit = document.querySelector("#ledger-unit");
const ledgerStore = document.querySelector("#ledger-store");
const ledgerMessage = document.querySelector("#ledger-message");
const ledgerCount = document.querySelector("#ledger-count");
const ledgerMonths = document.querySelector("#ledger-months");
const ledgerTrend = document.querySelector("#ledger-trend");
const ledgerPriceList = document.querySelector("#ledger-price-list");
const ledgerClearConfirm = document.querySelector("#ledger-clear-confirm");
const openLedgerMonths = new Set();
let pendingDeleteId = null;

function isValidDateKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = dateFromKey(value);
  return formatDateKey(date) === value && date.getFullYear() >= 2000 && date.getFullYear() <= 2100;
}

function cleanPurchase(value) {
  if (!value || typeof value !== "object") return null;
  const { id, date, item, amount, store, quantity, unit } = value;
  const hasQuantity = quantity !== null && quantity !== undefined;
  const valid = typeof id === "string" && id.length > 0 && id.length <= 40
    && isValidDateKey(date)
    && isValidName(item)
    && Number.isInteger(amount) && amount >= 1 && amount <= MAX_PURCHASE_YEN
    && (store === undefined || store === "" || (typeof store === "string" && store.trim().length <= MAX_STORE_LENGTH))
    && (!hasQuantity || (isValidQuantity(quantity) && inventoryUnits.has(unit)));
  if (!valid) return null;
  return {
    id,
    date,
    item: item.trim(),
    amount,
    store: typeof store === "string" ? store.trim() : "",
    quantity: hasQuantity ? quantity : null,
    unit: hasQuantity ? unit : null,
  };
}

function loadPurchases() {
  const saved = readStorage(STORAGE_KEYS.purchases, []);
  if (!Array.isArray(saved)) return [];
  const ids = new Set();
  const cleaned = [];
  saved.forEach((value) => {
    const purchase = cleanPurchase(value);
    if (!purchase || ids.has(purchase.id) || cleaned.length >= MAX_PURCHASES) return;
    ids.add(purchase.id);
    cleaned.push(purchase);
  });
  return cleaned;
}

function savePurchases() {
  writeStorage(STORAGE_KEYS.purchases, purchases);
  ownPrices = buildOwnPrices();
}

// 品名 → (基準 → { yen, date, per })。基準は、重さ・かさ（100g/100mlあたり）か、単位ごと（1個あたり など）。
// 同じ品名・基準では、日付が新しい記録（同じ日なら後から入れたもの）を使う。
function buildOwnPrices() {
  const prices = new Map();
  const ordered = purchases
    .map((purchase, index) => ({ purchase, index }))
    .sort((a, b) => a.purchase.date.localeCompare(b.purchase.date) || a.index - b.index);
  ordered.forEach(({ purchase }) => {
    if (purchase.quantity === null) return;
    const basis = getPriceBasis(purchase.unit);
    const baseAmount = Object.hasOwn(weightFactors, purchase.unit)
      ? purchase.quantity * weightFactors[purchase.unit]
      : purchase.quantity;
    const yen = (purchase.amount * basis.per) / baseAmount;
    const name = normalizeIngredient(purchase.item);
    if (!prices.has(name)) prices.set(name, new Map());
    prices.get(name).set(basis.key, { yen, date: purchase.date, label: purchase.item, unit: purchase.unit, per: basis.per });
  });
  return prices;
}

function formatYen(value) {
  return `${Math.round(value).toLocaleString("ja-JP")}円`;
}

function showLedgerMessage(text) {
  ledgerMessage.textContent = text;
}

function generatePurchaseId() {
  return `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

function formatMonthLabel(monthKey) {
  const [year, month] = monthKey.split("-");
  return `${year}年${Number(month)}月`;
}

function createPurchaseRow(purchase) {
  const row = document.createElement("li");
  row.className = "ledger-row";
  const info = document.createElement("span");
  info.className = "ledger-row-info";
  const name = document.createElement("span");
  name.className = "ledger-row-name";
  name.textContent = purchase.item;
  const meta = document.createElement("span");
  meta.className = "ledger-row-meta";
  const parts = [formatShortDate(dateFromKey(purchase.date))];
  if (purchase.store) parts.push(purchase.store);
  if (purchase.quantity !== null) parts.push(`${formatAmount(purchase.quantity)} ${purchase.unit}`);
  meta.textContent = parts.join(" · ");
  info.append(name, meta);
  const yen = document.createElement("span");
  yen.className = "ledger-row-yen";
  yen.textContent = formatYen(purchase.amount);
  row.append(info, yen);

  if (pendingDeleteId === purchase.id) {
    const confirm = document.createElement("span");
    confirm.className = "ledger-row-confirm";
    const ask = document.createElement("span");
    ask.textContent = "削除しますか？";
    const yes = document.createElement("button");
    yes.type = "button";
    yes.className = "ledger-danger-solid";
    yes.dataset.deleteYes = purchase.id;
    yes.textContent = "削除する";
    const no = document.createElement("button");
    no.type = "button";
    no.className = "ledger-small-button";
    no.dataset.deleteNo = purchase.id;
    no.textContent = "やめる";
    confirm.append(ask, yes, no);
    row.append(confirm);
  } else {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "ledger-small-button";
    remove.dataset.deleteId = purchase.id;
    remove.textContent = "削除";
    remove.setAttribute("aria-label", `${purchase.item}（${purchase.date}）の記録を削除`);
    row.append(remove);
  }
  return row;
}

function renderLedgerMonths() {
  ledgerMonths.replaceChildren();
  if (purchases.length === 0) {
    const empty = document.createElement("p");
    empty.className = "ledger-empty";
    empty.textContent = "まだ記録がありません。上のフォームから入れてください。";
    ledgerMonths.append(empty);
    return;
  }
  const sorted = purchases
    .map((purchase, index) => ({ purchase, index }))
    .sort((a, b) => b.purchase.date.localeCompare(a.purchase.date) || b.index - a.index)
    .map(({ purchase }) => purchase);
  const groups = new Map();
  sorted.forEach((purchase) => {
    const key = purchase.date.slice(0, 7);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(purchase);
  });
  const latestKey = groups.keys().next().value;
  if (openLedgerMonths.size === 0) openLedgerMonths.add(latestKey);
  groups.forEach((list, key) => {
    const details = document.createElement("details");
    details.className = "ledger-month";
    details.open = openLedgerMonths.has(key);
    details.dataset.month = key;
    const summary = document.createElement("summary");
    const label = document.createElement("span");
    label.textContent = formatMonthLabel(key);
    const total = document.createElement("span");
    total.className = "ledger-month-total";
    total.textContent = `合計 ${formatYen(list.reduce((sum, purchase) => sum + purchase.amount, 0))}（${list.length}件）`;
    summary.append(label, total);
    const rows = document.createElement("ul");
    rows.className = "ledger-rows";
    rows.append(...list.map(createPurchaseRow));
    details.append(summary, rows);
    ledgerMonths.append(details);
  });
}

const TREND_MONTHS = 6;

function recentMonthKeys(today, count) {
  const keys = [];
  for (let back = count - 1; back >= 0; back -= 1) {
    const date = new Date(today.getFullYear(), today.getMonth() - back, 1);
    keys.push(formatDateKey(date).slice(0, 7));
  }
  return keys;
}

function weekBuckets(today) {
  const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const buckets = [];
  for (let start = 1; start <= lastDay; start += 7) {
    const end = Math.min(start + 6, lastDay);
    buckets.push({ start, end, label: start === end ? `${start}日` : `${start}〜${end}日`, total: 0 });
  }
  return buckets;
}

function createTrendChart({ title, summary, note, bars }) {
  const figure = document.createElement("figure");
  figure.className = "trend-chart";
  const caption = document.createElement("figcaption");
  caption.textContent = title;
  const plot = document.createElement("div");
  plot.className = "trend-plot";
  plot.setAttribute("role", "img");
  plot.setAttribute("aria-label", summary);
  const max = Math.max(...bars.map((bar) => bar.value), 1);
  bars.forEach((bar) => {
    const column = document.createElement("div");
    column.className = "trend-column";
    const value = document.createElement("span");
    value.className = "trend-value";
    value.textContent = bar.future ? "—" : bar.value.toLocaleString("ja-JP");
    const track = document.createElement("span");
    track.className = "trend-track";
    const fill = document.createElement("span");
    fill.className = bar.current ? "trend-bar trend-bar-current" : "trend-bar";
    fill.style.setProperty("--bar", bar.value > 0 ? `${Math.max((bar.value / max) * 100, 3)}%` : "0%");
    track.append(fill);
    const label = document.createElement("span");
    label.className = "trend-label";
    label.textContent = bar.label;
    column.append(value, track, label);
    plot.append(column);
  });
  const footer = document.createElement("p");
  footer.className = "ledger-hint";
  footer.textContent = note;
  figure.append(caption, plot, footer);
  return figure;
}

function renderLedgerTrend() {
  ledgerTrend.replaceChildren();
  if (purchases.length === 0) {
    const empty = document.createElement("p");
    empty.className = "ledger-empty";
    empty.textContent = "記録を入れると、ここに月ごとと今月の支出の推移が出ます。";
    ledgerTrend.append(empty);
    return;
  }
  const today = new Date();
  const todayKey = formatDateKey(today);
  const monthKeys = recentMonthKeys(today, TREND_MONTHS);
  const monthTotals = new Map(monthKeys.map((key) => [key, 0]));
  const buckets = weekBuckets(today);
  const thisMonth = monthKeys[monthKeys.length - 1];
  purchases.forEach((purchase) => {
    const key = purchase.date.slice(0, 7);
    if (monthTotals.has(key)) monthTotals.set(key, monthTotals.get(key) + purchase.amount);
    if (key === thisMonth) {
      const day = Number(purchase.date.slice(8, 10));
      const bucket = buckets.find((item) => day >= item.start && day <= item.end);
      bucket.total += purchase.amount;
    }
  });

  const monthBars = monthKeys.map((key) => ({
    label: `${Number(key.slice(5))}月`,
    value: monthTotals.get(key),
    current: key === thisMonth,
  }));
  const monthSummary = monthBars.map((bar) => `${bar.label} ${formatYen(bar.value)}`).join("、");
  const weekBars = buckets.map((bucket) => ({
    label: bucket.label,
    value: bucket.total,
    future: formatDateKey(new Date(today.getFullYear(), today.getMonth(), bucket.start)) > todayKey,
  }));
  const weekSummary = weekBars
    .map((bar) => `${bar.label} ${bar.future ? "まだ先" : formatYen(bar.value)}`)
    .join("、");
  const monthNow = monthTotals.get(thisMonth);

  ledgerTrend.append(
    createTrendChart({
      title: `月ごとの合計（直近${TREND_MONTHS}か月・単位は円）`,
      summary: `月ごとの支出の合計、直近${TREND_MONTHS}か月。${monthSummary}。`,
      note: "いちばん右が今月（緑）です。",
      bars: monthBars,
    }),
    createTrendChart({
      title: `${Number(thisMonth.slice(5))}月の週ごとの支出（単位は円）`,
      summary: `今月の週ごとの支出。${weekSummary}。今月の合計 ${formatYen(monthNow)}。`,
      note: monthNow === 0 ? "今月の記録はまだありません。" : `今月の合計は ${formatYen(monthNow)} です。1日から7日ずつで区切っています。`,
      bars: weekBars,
    }),
  );
}

function renderLedgerPrices() {
  ledgerPriceList.replaceChildren();
  const entries = [];
  ownPrices.forEach((bases) => bases.forEach((price) => entries.push(price)));
  if (entries.length === 0) {
    const empty = document.createElement("li");
    empty.className = "ledger-empty";
    empty.textContent = "「買った量」を入れた記録があると、ここに出ます。";
    ledgerPriceList.append(empty);
    return;
  }
  entries.sort((a, b) => a.label.localeCompare(b.label, "ja"));
  entries.forEach((price) => {
    const item = document.createElement("li");
    item.className = "ledger-price-item";
    const name = document.createElement("span");
    name.textContent = price.label;
    const value = document.createElement("span");
    value.className = "ledger-price-value";
    const basis = price.per === 100 ? "100g（100ml）" : `1${price.unit}`;
    value.textContent = `${basis}あたり 約${formatYen(price.yen)}（${formatShortDate(dateFromKey(price.date))}）`;
    item.append(name, value);
    ledgerPriceList.append(item);
  });
}

function renderLedger() {
  ledgerCount.textContent = purchases.length === 0 ? "" : `${purchases.length}件`;
  renderLedgerTrend();
  renderLedgerMonths();
  renderLedgerPrices();
}

function refreshAfterLedgerChange() {
  renderLedger();
  renderShoppingList();
}

ledgerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (purchases.length >= MAX_PURCHASES) {
    showLedgerMessage(`記録できるのは${MAX_PURCHASES}件までです。書き出してから、古い記録を消してください。`);
    return;
  }
  const quantityText = ledgerQuantity.value.trim();
  const candidate = cleanPurchase({
    id: generatePurchaseId(),
    date: ledgerDate.value,
    item: ledgerItem.value,
    amount: Number(ledgerAmount.value),
    store: ledgerStore.value,
    quantity: quantityText === "" ? null : Number(quantityText),
    unit: ledgerUnit.value,
  });
  if (!candidate) {
    showLedgerMessage("入力を確かめてください。日付、品名（80字まで）、金額（1〜1,000,000円の整数）、店名（40字まで）、量（0より大きい数）。");
    return;
  }
  purchases.push(candidate);
  savePurchases();
  openLedgerMonths.add(candidate.date.slice(0, 7));
  ledgerItem.value = "";
  ledgerAmount.value = "";
  ledgerQuantity.value = "";
  showLedgerMessage(`「${candidate.item}」${formatYen(candidate.amount)}を記録しました。`);
  refreshAfterLedgerChange();
  ledgerItem.focus();
});

ledgerMonths.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { deleteId, deleteYes, deleteNo } = button.dataset;
  if (deleteId) {
    pendingDeleteId = deleteId;
    renderLedgerMonths();
    ledgerMonths.querySelector(`[data-delete-no="${deleteId}"]`)?.focus();
  } else if (deleteNo) {
    pendingDeleteId = null;
    renderLedgerMonths();
    ledgerMonths.querySelector(`[data-delete-id="${deleteNo}"]`)?.focus();
  } else if (deleteYes) {
    purchases = purchases.filter((purchase) => purchase.id !== deleteYes);
    pendingDeleteId = null;
    savePurchases();
    showLedgerMessage("1件削除しました。");
    refreshAfterLedgerChange();
  }
});

ledgerMonths.addEventListener("toggle", (event) => {
  const details = event.target.closest("details[data-month]");
  if (!details) return;
  if (details.open) openLedgerMonths.add(details.dataset.month);
  else openLedgerMonths.delete(details.dataset.month);
}, true);

document.querySelector("#ledger-export").addEventListener("click", () => {
  const data = { app: "komorebi", exportedAt: formatDateKey(new Date()), purchases };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `komorebi-records-${data.exportedAt}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showLedgerMessage(`${purchases.length}件を書き出しました（この端末のダウンロードに保存）。`);
});

document.querySelector("#ledger-clear").addEventListener("click", () => {
  ledgerClearConfirm.hidden = false;
  document.querySelector("#ledger-clear-no").focus();
});

document.querySelector("#ledger-clear-no").addEventListener("click", () => {
  ledgerClearConfirm.hidden = true;
  document.querySelector("#ledger-clear").focus();
});

document.querySelector("#ledger-clear-yes").addEventListener("click", () => {
  purchases = [];
  pendingDeleteId = null;
  try {
    localStorage.removeItem(STORAGE_KEYS.purchases);
  } catch (error) {
    console.error("記録を消せませんでした", error);
  }
  ownPrices = buildOwnPrices();
  ledgerClearConfirm.hidden = true;
  showLedgerMessage("記録をすべて消しました。");
  refreshAfterLedgerChange();
  document.querySelector("#ledger-clear").focus();
});

// ---- レシートから入力（文字の貼り付け → 解析 → 確認・編集 → 確定）。画像は保存せず、外へも送らない ----

const receiptPhoto = document.querySelector("#receipt-photo");
const receiptPreview = document.querySelector("#receipt-preview");
const receiptForm = document.querySelector("#receipt-form");
const receiptText = document.querySelector("#receipt-text");
const receiptDate = document.querySelector("#receipt-date");
const receiptStore = document.querySelector("#receipt-store");
const receiptMessage = document.querySelector("#receipt-message");
const receiptReview = document.querySelector("#receipt-review");
const receiptCheck = document.querySelector("#receipt-check");
const receiptWarnings = document.querySelector("#receipt-warnings");
const receiptRows = document.querySelector("#receipt-rows");
const receiptNameOptions = document.querySelector("#receipt-name-options");

const MAX_RECEIPT_PHOTO_BYTES = 20 * 1024 * 1024;
const MAX_RECEIPT_ROWS = 100;
const MAX_ALIAS_STORES = 50;
const MAX_ALIASES_PER_STORE = 300;
const NO_STORE_KEY = "(店名なし)";
const RECEIPT_IGNORE = /\d{2,4}-\d{2,4}-\d{3,4}|\d{4}[/.年-]\s*\d{1,2}[/.月-]\s*\d{1,2}|\d{1,2}:\d{2}|TEL|電話|レジ|責任者|担当|領収|登録番号|^T\d{13}/i;
const RECEIPT_EXCLUDE = /合計|小計|預り|預かり|釣|おつり|税|対象|点数|現金|クレジット|カード|支払|お買上|ポイント/;
const RECEIPT_TOTAL_SKIP = /小計|税|点数|ポイント|値引|割引/;
const RECEIPT_DISCOUNT = /値引|割引|引き|クーポン|ディスカウント|[%％]引|引$/;
const RECEIPT_QUANTITY = /^@?\d+(?:\.\d+)?\s*(?:円|コ|個|点|本|枚|袋|g|kg|ml|パック)?\s*[x×*@]\s*@?\d+(?:\.\d+)?\s*(?:円|コ|個|点|本|枚|袋)?$/i;
const RECEIPT_LINE = /^(.*?)\s*[¥\\]?\s*(?<![\d.,])(\d{1,3}(?:,\d{3})+|\d+)\s*(?:円)?\s*([-−▲△])?\s*(?:[*※軽])?\s*$/;

let receiptDraft = null;
let receiptPhotoUrl = null;
let receiptRowSeed = 0;
const receiptAliases = loadReceiptAliases();

function loadReceiptAliases() {
  const saved = readStorage(STORAGE_KEYS.receiptAliases, []);
  const aliases = new Map();
  if (!Array.isArray(saved)) return aliases;
  saved.forEach((entry) => {
    if (aliases.size >= MAX_ALIAS_STORES || !Array.isArray(entry) || entry.length !== 2) return;
    const [storeKey, pairs] = entry;
    if (typeof storeKey !== "string" || storeKey.length > MAX_STORE_LENGTH || !Array.isArray(pairs)) return;
    const names = new Map();
    pairs.forEach((pair) => {
      if (names.size >= MAX_ALIASES_PER_STORE || !Array.isArray(pair) || pair.length !== 2) return;
      if (isValidName(pair[0]) && isValidName(pair[1])) names.set(pair[0].trim(), pair[1].trim());
    });
    if (names.size > 0) aliases.set(storeKey, names);
  });
  return aliases;
}

function saveReceiptAliases() {
  writeStorage(STORAGE_KEYS.receiptAliases, Array.from(receiptAliases, ([storeKey, names]) => [storeKey, Array.from(names)]));
}

function receiptStoreKey(store) {
  const key = store.normalize("NFKC").trim().toLowerCase();
  return key === "" ? NO_STORE_KEY : key;
}

function learnReceiptAliases(storeKey, rows) {
  rows.forEach((row) => {
    const item = row.item.trim();
    if (!row.original || item === "" || item === row.original) return;
    if (!receiptAliases.has(storeKey)) {
      if (receiptAliases.size >= MAX_ALIAS_STORES) receiptAliases.delete(receiptAliases.keys().next().value);
      receiptAliases.set(storeKey, new Map());
    }
    const names = receiptAliases.get(storeKey);
    names.delete(row.original);
    if (names.size >= MAX_ALIASES_PER_STORE) names.delete(names.keys().next().value);
    names.set(row.original, item);
  });
  saveReceiptAliases();
}

function cleanReceiptName(name) {
  return name
    .replace(/[※＊*★☆]/g, " ")
    .replace(/[(（]軽[)）]/g, " ")
    .replace(/(^|\s)軽(?=\s|$)/g, " ")
    .replace(/^\d{8,}\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

// 写真から文字を読み取る部分。OCR の部品を入れたら、ここで画像（File）を受け取り、読み取った文字を返す。
// 返り値は文字列。部品がない間は null を返す。
async function readReceiptText(file) {
  void file;
  return null;
}

// 文字 → { rows, total, warnings, date }。NFKC で全角・半角をそろえ、行末の金額を取る。
function parseReceiptText(text, storeKey) {
  const normalized = text.normalize("NFKC");
  const aliases = receiptAliases.get(storeKey) ?? new Map();
  const rows = [];
  const warnings = [];
  let total = null;
  let subtotal = null;
  let outerTax = 0;
  let pending = "";
  normalized.split(/\r?\n/).forEach((rawLine) => {
    const line = rawLine.replace(/\s+/g, " ").trim();
    if (line === "") return;
    if (RECEIPT_IGNORE.test(line)) {
      pending = "";
      return;
    }
    const match = RECEIPT_LINE.exec(line);
    const amount = match ? Number(match[2].replaceAll(",", "")) : 0;
    if (!match || amount < 1 || amount > MAX_PURCHASE_YEN) {
      pending = line;
      return;
    }
    let name = match[1].trim();
    let negative = match[3] !== undefined;
    if (/[-−▲△]$/.test(name)) {
      negative = true;
      name = name.slice(0, -1).trim();
    }
    let note = "";
    if ((name === "" || RECEIPT_QUANTITY.test(name)) && pending !== "") {
      if (name !== "") note = `数量・単価：${name}`;
      name = pending;
    }
    pending = "";
    if (name === "") {
      warnings.push(`名前のない金額の行を飛ばしました：${amount.toLocaleString("ja-JP")}円`);
      return;
    }
    if (/合計/.test(name) && !RECEIPT_TOTAL_SKIP.test(name)) {
      if (total === null) total = amount;
      return;
    }
    if (/小計/.test(name)) subtotal = amount;
    if (/外税/.test(name) && !/対象/.test(name)) outerTax += amount;
    if (RECEIPT_EXCLUDE.test(name)) return;
    if (negative || RECEIPT_DISCOUNT.test(name)) {
      const previous = rows[rows.length - 1];
      if (!previous) {
        warnings.push(`値引きの行を、付ける品が見つからず飛ばしました：${name}`);
        return;
      }
      previous.amount -= amount;
      previous.note = [previous.note, `${name} ${amount.toLocaleString("ja-JP")}円引きを反映`].filter(Boolean).join(" / ");
      return;
    }
    const original = cleanReceiptName(name);
    if (original === "") return;
    if (rows.length >= MAX_RECEIPT_ROWS) {
      if (!warnings.some((warning) => warning.startsWith("行が多い"))) {
        warnings.push(`行が多いため、${MAX_RECEIPT_ROWS}行目以降は取り込んでいません。`);
      }
      return;
    }
    const fromDictionary = aliases.get(original);
    receiptRowSeed += 1;
    rows.push({
      id: receiptRowSeed,
      original,
      item: fromDictionary ?? original,
      amount,
      note: [note, fromDictionary ? "辞書から入れました" : ""].filter(Boolean).join(" / "),
    });
  });
  const dateMatch = /(\d{4})[/.年-]\s*(\d{1,2})[/.月-]\s*(\d{1,2})/.exec(normalized);
  const dateKey = dateMatch ? `${dateMatch[1]}-${dateMatch[2].padStart(2, "0")}-${dateMatch[3].padStart(2, "0")}` : "";
  return { rows, total, taxExcluded: subtotal !== null && total !== null && outerTax > 0 && subtotal + outerTax === total ? subtotal : null, warnings, date: isValidDateKey(dateKey) ? dateKey : "" };
}

function showReceiptMessage(text) {
  receiptMessage.textContent = text;
}

function receiptRowsSum() {
  return receiptDraft.rows.reduce((sum, row) => sum + (Number.isFinite(row.amount) ? row.amount : 0), 0);
}

function updateReceiptCheck() {
  const sum = receiptRowsSum();
  const sumText = formatYen(sum);
  receiptCheck.classList.remove("is-warning");
  if (receiptDraft.total === null) {
    receiptCheck.textContent = `明細の合計は ${sumText} です。合計の行が見つからなかったため、一致は確かめていません。`;
  } else if (sum === receiptDraft.total) {
    receiptCheck.textContent = `明細の合計 ${sumText} は、合計の行と一致しています。`;
  } else if (sum === receiptDraft.taxExcluded) {
    receiptCheck.textContent = `明細の合計 ${sumText} は、小計と一致しています。小計に外税を足すと、合計の行 ${formatYen(receiptDraft.total)} と一致します（税抜きの金額で記録されます）。`;
  } else {
    receiptCheck.classList.add("is-warning");
    receiptCheck.textContent = `注意：明細の合計 ${sumText} と、合計の行 ${formatYen(receiptDraft.total)} が一致しません（差 ${formatYen(Math.abs(sum - receiptDraft.total))}）。行の漏れや読み違いを確かめてください。`;
  }
}

function createReceiptRow(row, index) {
  const item = document.createElement("li");
  item.className = "receipt-row";
  item.dataset.rowId = String(row.id);
  const name = document.createElement("input");
  name.type = "text";
  name.maxLength = MAX_NAME_LENGTH;
  name.value = row.item;
  name.autocomplete = "off";
  name.setAttribute("list", "receipt-name-options");
  name.dataset.field = "item";
  name.setAttribute("aria-label", `${index + 1}行目の品名`);
  const amount = document.createElement("input");
  amount.type = "number";
  amount.min = "1";
  amount.max = String(MAX_PURCHASE_YEN);
  amount.step = "1";
  amount.inputMode = "numeric";
  amount.value = Number.isFinite(row.amount) ? String(row.amount) : "";
  amount.dataset.field = "amount";
  amount.setAttribute("aria-label", `${index + 1}行目の金額（円）`);
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "ledger-small-button";
  remove.dataset.removeRow = String(row.id);
  remove.textContent = "削除";
  remove.setAttribute("aria-label", `${index + 1}行目を削除`);
  item.append(name, amount, remove);
  if (row.note) {
    const note = document.createElement("span");
    note.className = "receipt-row-note";
    note.textContent = row.note;
    item.append(note);
  }
  return item;
}

function renderReceiptReview() {
  receiptRows.replaceChildren(...receiptDraft.rows.map(createReceiptRow));
  receiptWarnings.replaceChildren(...receiptDraft.warnings.map((warning) => {
    const li = document.createElement("li");
    li.textContent = warning;
    return li;
  }));
  const names = new Set(receiptAliases.get(receiptStoreKey(receiptStore.value))?.values());
  receiptNameOptions.replaceChildren(...Array.from(names, (value) => {
    const option = document.createElement("option");
    option.value = value;
    return option;
  }));
  updateReceiptCheck();
  receiptReview.hidden = false;
}

function clearReceiptPhoto() {
  if (receiptPhotoUrl) URL.revokeObjectURL(receiptPhotoUrl);
  receiptPhotoUrl = null;
  receiptPreview.removeAttribute("src");
  receiptPreview.hidden = true;
  receiptPhoto.value = "";
}

function clearReceiptDraft() {
  receiptDraft = null;
  receiptReview.hidden = true;
  receiptRows.replaceChildren();
  receiptText.value = "";
  clearReceiptPhoto();
}

receiptPhoto.addEventListener("change", async () => {
  if (receiptPhotoUrl) URL.revokeObjectURL(receiptPhotoUrl);
  receiptPhotoUrl = null;
  const file = receiptPhoto.files[0];
  if (!file) {
    receiptPreview.hidden = true;
    return;
  }
  if (!file.type.startsWith("image/") || file.size > MAX_RECEIPT_PHOTO_BYTES) {
    clearReceiptPhoto();
    showReceiptMessage("画像ファイル（20MB まで）を選んでください。");
    return;
  }
  receiptPhotoUrl = URL.createObjectURL(file);
  receiptPreview.src = receiptPhotoUrl;
  receiptPreview.hidden = false;
  showReceiptMessage("文字を読み取っています。");
  try {
    const text = await readReceiptText(file);
    if (typeof text === "string" && text.trim() !== "") {
      receiptText.value = text;
      showReceiptMessage("読み取りました。内容を確かめて「文字を解析する」を押してください。");
    } else {
      showReceiptMessage("写真から文字を読み取る部品はまだ入っていません。写真を見ながら、文字を下の欄に入力か貼り付けしてください。");
    }
  } catch (error) {
    console.error("レシートの読み取りに失敗しました", error);
    showReceiptMessage("読み取りに失敗しました。文字を下の欄に入力してください。");
  }
});

receiptForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (receiptText.value.trim() === "") {
    showReceiptMessage("読み取り結果の文字を入れてください。");
    return;
  }
  const result = parseReceiptText(receiptText.value, receiptStoreKey(receiptStore.value));
  receiptDraft = result;
  if (result.date) receiptDate.value = result.date;
  renderReceiptReview();
  showReceiptMessage(result.rows.length === 0
    ? "品名と金額の行が見つかりませんでした。「行を追加」で入れられます。"
    : `${result.rows.length}行を読み取りました。直して「確定して記録する」を押すと、記録に書きます。`);
});

receiptRows.addEventListener("input", (event) => {
  const field = event.target.dataset.field;
  const row = receiptDraft?.rows.find((value) => String(value.id) === event.target.closest("li")?.dataset.rowId);
  if (!field || !row) return;
  if (field === "item") {
    row.item = event.target.value;
  } else {
    row.amount = event.target.value === "" ? null : Number(event.target.value);
    updateReceiptCheck();
  }
});

receiptRows.addEventListener("click", (event) => {
  const id = event.target.closest("button")?.dataset.removeRow;
  if (!id || !receiptDraft) return;
  receiptDraft.rows = receiptDraft.rows.filter((row) => String(row.id) !== id);
  renderReceiptReview();
  receiptReview.querySelector("#receipt-add").focus();
});

document.querySelector("#receipt-add").addEventListener("click", () => {
  if (!receiptDraft || receiptDraft.rows.length >= MAX_RECEIPT_ROWS) return;
  receiptRowSeed += 1;
  receiptDraft.rows.push({ id: receiptRowSeed, original: "", item: "", amount: null, note: "" });
  renderReceiptReview();
  receiptRows.querySelector("li:last-child input").focus();
});

document.querySelector("#receipt-cancel").addEventListener("click", () => {
  clearReceiptDraft();
  showReceiptMessage("やめました。記録には書いていません。");
});

document.querySelector("#receipt-confirm").addEventListener("click", () => {
  if (!receiptDraft) return;
  const rows = receiptDraft.rows;
  if (rows.length === 0) {
    showReceiptMessage("記録する行がありません。");
    return;
  }
  if (purchases.length + rows.length > MAX_PURCHASES) {
    showReceiptMessage(`記録できるのは${MAX_PURCHASES}件までです。書き出してから、古い記録を消してください。`);
    return;
  }
  const candidates = rows.map((row) => cleanPurchase({
    id: generatePurchaseId(),
    date: receiptDate.value,
    item: row.item,
    amount: row.amount,
    store: receiptStore.value,
    quantity: null,
    unit: null,
  }));
  const badIndex = candidates.indexOf(null);
  if (badIndex !== -1) {
    showReceiptMessage(`${badIndex + 1}行目の品名か金額を確かめてください（品名は80字まで、金額は1〜1,000,000円の整数）。日付も確かめてください。`);
    receiptRows.querySelectorAll("li")[badIndex]?.querySelector("input")?.focus();
    return;
  }
  purchases.push(...candidates);
  savePurchases();
  learnReceiptAliases(receiptStoreKey(receiptStore.value), rows);
  openLedgerMonths.add(receiptDate.value.slice(0, 7));
  const count = candidates.length;
  clearReceiptDraft();
  showReceiptMessage(`${count}件を記録しました。`);
  refreshAfterLedgerChange();
});

ledgerDate.value = formatDateKey(new Date());
receiptDate.value = ledgerDate.value;
renderLedger();

renderPantry();
renderPlanAndShopping();
renderRecipes();

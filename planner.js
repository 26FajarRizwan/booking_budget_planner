// planner.js
// External JavaScript for planner.html (LGU Computing Society Activity Planner).
// data.js must be loaded first, because this file reads the societyActivities array.

// ---------- Business rules (roll number Fa24-BSCS-026, so R = 6) ----------
const ROLL_DIGIT = 6;
const DISCOUNT_PERCENT = 5 + ROLL_DIGIT;        // 11 percent
const DISCOUNT_MIN_ITEMS = 3;                   // discount needs at least 3 distinct items
const SERVICE_CHARGE = 100 + 20 * ROLL_DIGIT;   // PKR 220 once for a non-empty plan
const QUANTITY_CAP = 2 + ROLL_DIGIT;            // 8 seats, or fewer if capacity is lower

// ---------- Elements used by the catalogue ----------
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const showAllButton = document.getElementById("show-all-btn");
const catalogueList = document.getElementById("catalogue-list");
const catalogueStatus = document.querySelector("#catalogue-status");

// ---------- Small helper functions ----------

// Returns an amount as text with two decimal places, for example "PKR 1200.00".
// The amount itself stays a number until this moment.
function formatMoney(amount) {
  return "PKR " + amount.toFixed(2);
}

// Turns "2026-12-14" into a readable date such as "Mon 14 Dec 2026".
// The parts are passed to the Date constructor so the date is read in local time.
function formatDate(isoText) {
  const parts = isoText.split("-");
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

// Returns the largest number of seats one plan may hold for this record:
// the smaller of the seats left and the roll-number cap.
function getMaxQuantity(record) {
  return Math.min(record.capacity, QUANTITY_CAP);
}

// Returns a list of the distinct categories, in the order they first appear.
function getCategories(records) {
  const categories = [];
  for (let i = 0; i < records.length; i++) {
    if (!categories.includes(records[i].category)) {
      categories.push(records[i].category);
    }
  }
  return categories;
}

// Returns only the records whose name contains the search text and whose
// category matches. Spaces at either end and letter case are ignored.
function filterActivities(records, searchText, category) {
  const cleanSearch = searchText.trim().toLowerCase();
  return records.filter(function (record) {
    const nameMatches = record.name.toLowerCase().includes(cleanSearch);
    const categoryMatches = category === "all" || record.category === category;
    return nameMatches && categoryMatches;
  });
}

// ---------- Catalogue display ----------

// Builds one activity card with DOM methods. All text is set with textContent.
function createActivityCard(record) {
  const limit = getMaxQuantity(record);

  const card = document.createElement("article");
  card.classList.add("activity-card");

  const top = document.createElement("div");
  top.classList.add("card-top");
  const badge = document.createElement("span");
  badge.classList.add("badge");
  badge.textContent = record.category;
  const idText = document.createElement("span");
  idText.classList.add("card-id");
  idText.textContent = record.id;
  top.appendChild(badge);
  top.appendChild(idText);

  const title = document.createElement("h3");
  title.textContent = record.name;

  const description = document.createElement("p");
  description.textContent = record.description;

  const when = document.createElement("p");
  when.classList.add("card-meta");
  when.textContent = formatDate(record.date) + " · " + record.slot;

  const priceLine = document.createElement("p");
  priceLine.classList.add("card-meta");
  const price = document.createElement("span");
  price.classList.add("card-price");
  price.textContent = formatMoney(record.price) + " per seat";
  priceLine.appendChild(price);

  const actions = document.createElement("div");
  actions.classList.add("card-actions");
  const fieldBox = document.createElement("div");
  const quantityLabel = document.createElement("label");
  quantityLabel.htmlFor = "qty-" + record.id;
  quantityLabel.textContent = "Seats";
  const quantityInput = document.createElement("input");
  quantityInput.type = "number";
  quantityInput.id = "qty-" + record.id;
  quantityInput.min = "1";
  quantityInput.max = String(Math.max(limit, 1));
  quantityInput.value = "1";
  fieldBox.appendChild(quantityLabel);
  fieldBox.appendChild(quantityInput);
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.textContent = "Add to plan";
  actions.appendChild(fieldBox);
  actions.appendChild(addButton);

  if (limit === 0) {
    card.classList.add("is-full");
    badge.classList.add("badge-full");
    badge.textContent = record.category + " · Fully booked";
    priceLine.appendChild(document.createTextNode(" · no seats left"));
    quantityInput.disabled = true;
    addButton.disabled = true;
    addButton.textContent = "Fully booked";
  } else {
    priceLine.appendChild(document.createTextNode(
      " · " + record.capacity + " seats left · up to " + limit + " per plan"));
  }

  card.appendChild(top);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(when);
  card.appendChild(priceLine);
  card.appendChild(actions);
  return card;
}

// Shows the cards that match the current search text and category.
function renderCatalogue() {
  const searchText = searchInput.value;
  const category = categoryFilter.value;
  const matches = filterActivities(societyActivities, searchText, category);

  catalogueList.textContent = "";
  matches.forEach(function (record) {
    catalogueList.appendChild(createActivityCard(record));
  });

  catalogueStatus.textContent = "Showing " + matches.length + " of " + societyActivities.length + " activities.";

  if (matches.length === 0) {
    let message = "No activities match";
    if (searchText.trim() !== "") {
      message += " \"" + searchText.trim() + "\"";
    }
    if (category !== "all") {
      message += " in the " + category + " category";
    }
    message += ". Check the spelling, or press Show all to see every activity.";

    const empty = document.createElement("p");
    empty.classList.add("empty-state");
    empty.textContent = message;
    catalogueList.appendChild(empty);
  }
}

// ---------- Page set-up ----------

// Writes the rule text from the constants, so the page always matches the code.
function showRuleText() {
  document.getElementById("rule-discount").textContent =
    "Group discount: " + DISCOUNT_PERCENT + "% off the subtotal when your plan has at least " +
    DISCOUNT_MIN_ITEMS + " different activities.";
  document.getElementById("rule-service").textContent =
    "Service charge: " + formatMoney(SERVICE_CHARGE) + " once for any plan that is not empty.";
  document.getElementById("rule-quantity").textContent =
    "Seat limit: up to " + QUANTITY_CAP + " seats per activity, or fewer when fewer seats are left.";
  document.getElementById("rule-clash").textContent =
    "Time-slot clash: you cannot add two activities held on the same date in the same slot.";
}

// Adds one option to the category drop-down for each category in the data.
function fillCategoryOptions() {
  const categories = getCategories(societyActivities);
  for (let i = 0; i < categories.length; i++) {
    const option = document.createElement("option");
    option.value = categories[i];
    option.textContent = categories[i];
    categoryFilter.appendChild(option);
  }
}

// ---------- Events ----------

searchInput.addEventListener("input", renderCatalogue);
categoryFilter.addEventListener("change", renderCatalogue);

showAllButton.addEventListener("click", function () {
  searchInput.value = "";
  categoryFilter.value = "all";
  renderCatalogue();
});

showRuleText();
fillCategoryOptions();
renderCatalogue();

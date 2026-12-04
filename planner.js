// External JavaScript for Interactive Planner
// Global state
let selectedPlan = []; // Array of { id, name, category, unitPrice, qty, maxAllowed }

document.addEventListener("DOMContentLoaded", () => {
  renderCatalogue(COURSES_DATA);

  // Event Listeners
  document
    .getElementById("searchInput")
    .addEventListener("input", filterCatalogue);
  document
    .getElementById("categoryFilter")
    .addEventListener("change", filterCatalogue);
  document
    .getElementById("resetFilterBtn")
    .addEventListener("click", resetCatalogueFilters);
  document
    .getElementById("clearPlanBtn")
    .addEventListener("click", clearPlanWithConfirm);
  document
    .getElementById("checkBudgetBtn")
    .addEventListener("click", verifyBudget);
});

// 1. Render catalogue cards
function renderCatalogue(courses) {
  const grid = document.getElementById("catalogueGrid");
  const noMatch = document.getElementById("noResultsMsg");
  grid.innerHTML = "";

  if (courses.length === 0) {
    noMatch.style.display = "block";
    return;
  }
  noMatch.style.display = "none";

  courses.forEach((course) => {
    // Business Rule: Maximum quantity = min(capacity, 2 + R) where R=7 -> max 9
    const maxAllowed = Math.min(course.capacity, 2 + ROLL_LAST_DIGIT);

    const card = document.createElement("div");
    card.className = "course-card";

    // Using textContent and element construction to prevent innerHTML injection
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = course.category;

    const title = document.createElement("h3");
    title.textContent = course.name;

    const desc = document.createElement("p");
    desc.textContent = course.description;

    const priceInfo = document.createElement("div");
    priceInfo.style.fontWeight = "bold";
    priceInfo.style.marginBottom = "8px";
    priceInfo.textContent = `Fee: PKR ${course.unitPrice.toLocaleString()} (Cap: ${course.capacity})`;

    const actionDiv = document.createElement("div");
    actionDiv.className = "card-action";

    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.min = "1";
    qtyInput.max = maxAllowed;
    qtyInput.value = "1";
    qtyInput.id = `qty_${course.id}`;

    const addBtn = document.createElement("button");
    addBtn.className = "btn-primary";
    addBtn.textContent = "Add to Plan";
    addBtn.addEventListener("click", () => {
      const q = parseInt(qtyInput.value, 10);
      addItemToPlan(course.id, q, maxAllowed);
    });

    actionDiv.appendChild(qtyInput);
    actionDiv.appendChild(addBtn);

    card.appendChild(badge);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(priceInfo);
    card.appendChild(actionDiv);

    grid.appendChild(card);
  });
}

// 2. Filter Catalogue (Search + Category)
function filterCatalogue() {
  const searchTerm = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();
  const selectedCategory = document.getElementById("categoryFilter").value;

  const filtered = COURSES_DATA.filter((course) => {
    const matchesName = course.name.toLowerCase().includes(searchTerm);
    const matchesCategory =
      selectedCategory === "ALL" || course.category === selectedCategory;
    return matchesName && matchesCategory;
  });

  renderCatalogue(filtered);
}

function resetCatalogueFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("categoryFilter").value = "ALL";
  renderCatalogue(COURSES_DATA);
}

// 3. Add Item to Plan (Handling Duplicates with while loop per specs)
function addItemToPlan(courseId, quantity, maxAllowed) {
  if (isNaN(quantity) || quantity <= 0) {
    alert("Please enter a valid quantity of 1 or more.");
    return;
  }

  const course = COURSES_DATA.find((c) => c.id === courseId);
  if (!course) return;

  // Search existing item using while loop as specified in requirements
  let existingIndex = -1;
  let i = 0;
  while (i < selectedPlan.length) {
    if (selectedPlan[i].id === courseId) {
      existingIndex = i;
      break;
    }
    i++;
  }

  if (existingIndex !== -1) {
    const newQty = selectedPlan[existingIndex].qty + quantity;
    if (newQty > maxAllowed) {
      alert(
        `Cannot add ${quantity} more. Maximum limit for ${course.name} is ${maxAllowed}.`,
      );
      selectedPlan[existingIndex].qty = maxAllowed;
    } else {
      selectedPlan[existingIndex].qty = newQty;
    }
  } else {
    const finalQty = Math.min(quantity, maxAllowed);
    selectedPlan.push({
      id: course.id,
      name: course.name,
      category: course.category,
      unitPrice: course.unitPrice,
      qty: finalQty,
      maxAllowed: maxAllowed,
    });
  }

  renderPlanTable();
  calculateQuotation();
}

// 4. Render Selected Plan Table
function renderPlanTable() {
  const tbody = document.getElementById("planTableBody");
  tbody.innerHTML = "";

  if (selectedPlan.length === 0) {
    const emptyRow = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.style.textAlign = "center";
    cell.textContent =
      "Your training plan is currently empty. Add courses above.";
    emptyRow.appendChild(cell);
    tbody.appendChild(emptyRow);
    return;
  }

  selectedPlan.forEach((item, index) => {
    const tr = document.createElement("tr");

    const tdName = document.createElement("td");
    tdName.textContent = item.name;

    const tdCat = document.createElement("td");
    tdCat.textContent = item.category;

    const tdPrice = document.createElement("td");
    tdPrice.textContent = "PKR " + item.unitPrice.toLocaleString();

    // Quantity modifier
    const tdQty = document.createElement("td");
    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.min = "1";
    qtyInput.max = item.maxAllowed;
    qtyInput.value = item.qty;
    qtyInput.style.width = "55px";
    qtyInput.addEventListener("change", (e) => {
      let val = parseInt(e.target.value, 10);
      if (isNaN(val) || val < 1) val = 1;
      if (val > item.maxAllowed) {
        alert(`Maximum allowed quantity is ${item.maxAllowed}`);
        val = item.maxAllowed;
      }
      item.qty = val;
      renderPlanTable();
      calculateQuotation();
    });
    tdQty.appendChild(qtyInput);

    const tdSub = document.createElement("td");
    tdSub.textContent = "PKR " + (item.unitPrice * item.qty).toLocaleString();

    const tdAction = document.createElement("td");
    const removeBtn = document.createElement("button");
    removeBtn.className = "btn-danger";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      selectedPlan.splice(index, 1);
      renderPlanTable();
      calculateQuotation();
    });
    tdAction.appendChild(removeBtn);

    tr.appendChild(tdName);
    tr.appendChild(tdCat);
    tr.appendChild(tdPrice);
    tr.appendChild(tdQty);
    tr.appendChild(tdSub);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
  });
}

// 5. Calculate Quotation (Order of operations from specification)
function calculateQuotation() {
  const distinctCount = selectedPlan.length;
  document.getElementById("distinctCount").textContent = distinctCount;

  if (distinctCount === 0) {
    document.getElementById("subtotalVal").textContent = "PKR 0.00";
    document.getElementById("discountVal").textContent = "PKR 0.00";
    document.getElementById("serviceVal").textContent = "PKR 0.00";
    document.getElementById("finalTotalVal").textContent = "PKR 0.00";
    document.getElementById("additionalRuleNote").style.display = "none";
    return;
  }

  // 1. Subtotal with for loop
  let subtotal = 0;
  for (let k = 0; k < selectedPlan.length; k++) {
    subtotal += selectedPlan[k].unitPrice * selectedPlan[k].qty;
  }

  // 2. Discount: 5 + R = 12% if at least 3 distinct items
  let discountRate = 0.05 + ROLL_LAST_DIGIT / 100; // 0.12
  let discountAmount = 0;
  if (distinctCount >= 3) {
    discountAmount = subtotal * discountRate;
  }

  // 3. Service Charge: 100 + (20 * R) = 240
  let serviceCharge = 100 + 20 * ROLL_LAST_DIGIT;

  // Additional Business Rule: If subtotal > 15,000, waive service charge completely!
  let ruleNote = document.getElementById("additionalRuleNote");
  if (subtotal > 15000) {
    serviceCharge = 0;
    ruleNote.style.display = "block";
  } else {
    ruleNote.style.display = "none";
  }

  // 4. Final Total: Subtotal - discount + service charge
  let finalTotal = subtotal - discountAmount + serviceCharge;

  document.getElementById("subtotalVal").textContent =
    "PKR " + subtotal.toFixed(2);
  document.getElementById("discountVal").textContent =
    "PKR " +
    discountAmount.toFixed(2) +
    (distinctCount >= 3 ? " (12% applied)" : " (0%)");
  document.getElementById("serviceVal").textContent =
    "PKR " + serviceCharge.toFixed(2);
  document.getElementById("finalTotalVal").textContent =
    "PKR " + finalTotal.toFixed(2);

  return finalTotal;
}

// 6. Clear Plan with confirm()
function clearPlanWithConfirm() {
  if (selectedPlan.length === 0) {
    alert("Plan is already empty.");
    return;
  }
  const confirmed = confirm(
    "Are you sure you want to clear your entire selected plan?",
  );
  if (confirmed) {
    selectedPlan = [];
    renderPlanTable();
    calculateQuotation();
    const bRes = document.getElementById("budgetResult");
    bRes.style.display = "none";
  }
}

// 7. Check Budget Verification
function verifyBudget() {
  const budgetRaw = document.getElementById("budgetInput").value.trim();
  const resultDiv = document.getElementById("budgetResult");
  resultDiv.style.display = "block";

  // Error handling with throw & try...catch as per specs
  try {
    if (budgetRaw === "") {
      throw new Error(
        "Budget input cannot be blank. Please enter a valid amount.",
      );
    }
    const budget = Number(budgetRaw);
    if (isNaN(budget) || budget < 0) {
      throw new Error("Invalid budget! Budget must be a non-negative number.");
    }

    const currentFinalTotal = calculateQuotation() || 0;

    resultDiv.className = "budget-status";
    if (budget === currentFinalTotal) {
      resultDiv.classList.add("within-budget");
      resultDiv.textContent = `Status: Exactly on budget! Budget: PKR ${budget.toFixed(2)} = Total: PKR ${currentFinalTotal.toFixed(2)}.`;
    } else if (budget > currentFinalTotal) {
      const remaining = budget - currentFinalTotal;
      resultDiv.classList.add("within-budget");
      resultDiv.textContent = `Status: Within budget! You have PKR ${remaining.toFixed(2)} remaining.`;
    } else {
      const exceeded = currentFinalTotal - budget;
      resultDiv.classList.add("over-budget");
      resultDiv.textContent = `Status: Over budget! Your plan exceeds the budget by PKR ${exceeded.toFixed(2)}.`;
    }
  } catch (err) {
    resultDiv.className = "budget-status error-budget";
    resultDiv.textContent = err.message;
  }
}

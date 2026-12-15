const submitButton = document.querySelector("#submit-order");
const statusMessage = document.querySelector("#order-status");
const drinkName = "Cold Latte";
const basePrice = 65;
const isMember = true;
let totalPrice = basePrice;

const sweetness = 50;
const isAvailable = true;

const canOrder = isAvailable && sweetness >= 0 && sweetness <= 100;
console.log(canOrder); // True

const drinks = ["Cold Americano", "Cold Latte", "Cold Thai Tea"];

for (const drink of drinks) {
  console.log("Today drinks", `: ${drink}`);
}

if (isMember) {
  totalPrice = basePrice - 5;
}

console.log(`${drinkName}: ${totalPrice} Baht`);

function renderOrderStatus(message) {
  statusMessage.textContent = message;
}

submitButton.addEventListener("click", () => {
  const result = validateOrderDraft({
    customerName: "Scout",
    sweetness: 70
  });
    if (!result.valid) {
      renderOrderStatus("Recheck data before purchasing again");
      return;
    }

    renderOrderStatus("Save the order draft");
});

function describeQueue(queueLength) {
  if (queueLength === 0) {
    return "No queue, waiting for drink card no so long";
  }

  if (queueLength <= 5) {
    return "There are some queue";
  }

  return "The queue is quite long. Please wait for notification!";
}

function calculateDiscountedPrice(price, discountPercent) {
  return price - (price * discountPercent / 100);
}

const memberPrice = calculateDiscountedPrice(65, 10);
console.log(memberPrice); // 58.5

function validateOrderDraft(draft) {
  const errors = {};

  if (!draft.customerName.trim()) {
    errors.customerName = "Enter your cup name";
  }

  if (!Number.isInteger(draft.sweetness) || draft.sweetness < 0 || draft.sweetness > 100) {
    errors.sweetness = "Select sweet level from 0 to 100";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

const latte = {
  id: "latte-iced",
  name: "Cold Latte",
  price: 65,
  available: true
};

const menu = [
  latte,
    { id: "americano-iced", name: "Cold Americano", price: 55, available: true },
    { id: "thai-tea-iced", name: "Cold Thai Tea", price: 60, available: false}
];

const availableMenu = menu.filter((drink) => drink.available);
const names = availableMenu.map((drink) => drink.name);
console.log(names);

console.info({drinkId: "latte-iced", sweetness: 50});
console.warn("Remain menu ingredient(s)");
console.error("Customer name of drink not found");

class HttpError extends Error {
  constructor(status, problem) {
    super(problem?.detail || problem?.title || `HTTP ${status}`);
    this.status = status;
    this.problem = problem;
  }
}

async function readProblem(response) {
  try {
    return await response.json();
  } catch {
    return { title: response.statusText };
  }
}

async function listOrders({ signal } = {}) {
  const response = await fetch("/api/orders", {
    headers: { Accept: "application/json" },
    signal
  });

  if (!response.ok) {
    const problem = await readProblem(response);
    throw new HttpError(response.status, problem);
  }

  return response.json();
}

async function readProblem(response) {
  const type = response.headers.get("content-type") ?? "";
  if (type.includes("json")) {
    return response.json();
  }
  return { title: await response.text() };
}

async function loadOrders() {
  const controller = new AbortController();

  try {
    renderLoading();
    const result = await listOrders({ signal: controller.signal });
    result.data.length === 0
      ? renderEmpty()
      : renderOrders(result.data);
  } catch (error) {
    if (error.name !== "AbortError") renderError(error);
  }
}

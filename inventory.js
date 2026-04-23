// ─────────────────────────────────────────────
// Q6–Q11 — Inventory
// ─────────────────────────────────────────────

// Product 1
const product1 = {
    name: "Indomie Noodles",
    category: "Food",
    price: 500,
    quantity: 8,
    minStockLevel: 10,
    discountRate: 0.15
};

console.log(`Product: ${product1.name} (${product1.category})`);
console.log(`Price: ${product1.price} RWF  |  Quantity: ${product1.quantity} units`);

// Q7
const total1 = product1.price * product1.quantity;
const discount1 = product1.price * product1.discountRate;
const finalPrice1 = product1.price - discount1;

console.log(`Total stock value: ${total1} RWF`);
console.log(`Discount per unit: ${discount1} RWF`);
console.log(`Discounted price: ${finalPrice1} RWF`);

// Q8
if (product1.quantity === 0) {
    console.log(`${product1.name}: OUT OF STOCK — Reorder immediately.`);
} else if (product1.quantity < product1.minStockLevel) {
    console.log(`${product1.name}: LOW STOCK — ${product1.quantity} units remaining.`);
} else if (product1.quantity <= 50) {
    console.log(`${product1.name}: Healthy stock — ${product1.quantity} units.`);
} else {
    console.log(`${product1.name}: Well stocked — ${product1.quantity} units.`);
}

// Product 2
const product2 = {
    name: "Inyange Juice",
    category: "Beverage",
    price: 1400,
    quantity: 12,
    minStockLevel: 10,
    discountRate: 0.10
};

const total2 = product2.price * product2.quantity;
const discount2 = product2.price * product2.discountRate;
const finalPrice2 = product2.price - discount2;

// Q9 — Comparison
console.log("── PRICE COMPARISON ──");
if (product1.price < product2.price) {
    console.log(`Budget pick: ${product1.name}`);
    console.log(`${product1.name} is ${Math.abs(product1.price - product2.price)} RWF cheaper than ${product2.name}.`);
} else if (product2.price < product1.price) {
    console.log(`Budget pick: ${product2.name}`);
} else {
    console.log("Both products are the same price.");
}

// Q10 — Alerts
let alert = false;

if (product1.quantity === 0 || product2.quantity === 0) {
    console.log("URGENT: Out of stock detected!");
    alert = true;
}

if (product1.quantity < product1.minStockLevel && product2.quantity < product2.minStockLevel) {
    console.log("ALERT: Both products low.");
    alert = true;
}

if ((product1.price > 1500 && product1.quantity < product1.minStockLevel) ||
    (product2.price > 1500 && product2.quantity < product2.minStockLevel)) {
    console.log("PRIORITY: Expensive product low!");
    alert = true;
}

if (!alert) {
    console.log("Inventory status: all products OK.");
}

// Q11 — Report

console.log("=== KIGALI SHOP INVENTORY REPORT ===");

const totalProducts = 2;
const combined = total1 + total2;

let expensiveName;
let expensivePrice;

if (product1.price > product2.price) {
    expensiveName = product1.name;
    expensivePrice = product1.price;
} else {
    expensiveName = product2.name;
    expensivePrice = product2.price;
}

let lowStockCount = 0;
if (product1.quantity < product1.minStockLevel) lowStockCount++;
if (product2.quantity < product2.minStockLevel) lowStockCount++;

console.log(`Total products:        ${totalProducts}`);
console.log(`Total inventory value: ${combined} RWF`);
console.log(`Most expensive item:   ${expensiveName} (${expensivePrice} RWF)`);
console.log(`Products needing restock: ${lowStockCount}`);

console.log("─────────────────────────────────────");
console.log("Insight: Indomie Noodles is below minimum stock.");
console.log("         Restock before the next market day.");
console.log("=====================================");

// ─────────────────────────────────────────────
// PREVIEW ANSWERS (Q11)
// ─────────────────────────────────────────────

// console.log(products[0].name); → "Indomie Noodles"
// console.log(products[2].price); → 2500
// console.log(products.length); → 4

// products[0] means the FIRST item in the list (index starts at 0).

// Using an array solves the problem of managing many products.
// Instead of creating product1, product2, product3... we store all
// products in one list and loop through them easily.
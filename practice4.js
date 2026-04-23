const productName = "Indomie Noodles";
const category = "Food";
let price = 500;
let quantity = 20;
let instock = true;

// Stock checker
if (quantity === 0) {
  console.log("CRITICAL: Out of stock. Reorder immediately.");
} else if (quantity < 10) {
  console.log("WARNING: Low stock. Consider reordering.");
} else if (quantity <= 50) {
  console.log("OK: Healthy stock level. //with quantity =20");
} else {
  console.log("FULL: Warehouse well stocked.");
}

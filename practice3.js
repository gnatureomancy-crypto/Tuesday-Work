const productname = "Indomie Noodles";
const category = "Food";
let price = 500;
let quantity = 20;
let instock = true;

console.log(price > 1000);

console.log(quantity === 20);

console.log(quantity !== 0);

let totalvalue = price * quantity;
console.log(`Remainder after splitting 3 ways: ${totalvalue % 3} RWF`);

let pricewithtax = price * 1.10;
console.log(`Price including 10% tax: ${pricewithtax} RWF`);
// ==========================================================
// Mama's Kitchen – Shopping Cart
// The HTML and CSS are done. Your job: make it work!
// ==========================================================

// 1. THE DATA
// Use these products, or replace them with your own (at least 8).
const products = [
  { id: 1, name: "Jollof Rice", price: 2500, category: "Rice", emoji: "🍛", available: true },
  { id: 2, name: "Fried Rice", price: 2500, category: "Rice", emoji: "🍚", available: true },
  { id: 3, name: "Suya", price: 1500, category: "Grill", emoji: "🍢", available: true },
  { id: 4, name: "Pounded Yam & Egusi", price: 3000, category: "Swallow", emoji: "🍲", available: false },
  { id: 5, name: "Puff-Puff", price: 500, category: "Snacks", emoji: "🍩", available: true },
  { id: 6, name: "Chicken Wings", price: 3500, category: "Grill", emoji: "🍗", available: true },
  { id: 7, name: "Amala & Ewedu", price: 2800, category: "Swallow", emoji: "🥣", available: true },
  { id: 8, name: "Meat Pie", price: 800, category: "Snacks", emoji: "🥧", available: true }
];

// The cart starts empty. Each item could look like:
// { id: 1, name: "Jollof Rice", price: 2500, emoji: "🍛", quantity: 2 }
let cart = [];

const DELIVERY_FEE = 1000;
const FREE_DELIVERY_FROM = 10000;


// 2. SELECT THE ELEMENTS YOU NEED
// TODO: use document.querySelector to select:
// #product-grid, #search, the .filter-btn buttons, #no-results,
// #cart-count, #cart-items, #cart-empty, #subtotal, #delivery,
// #delivery-note, #total, #checkout and #clear-cart


// 3. SHOW THE PRODUCTS
// TODO: write a function renderProducts(list) that:
//  - clears #product-grid
//  - creates one .product-card per product (copy the structure of the sample card in index.html)
//  - adds the "sold-out" class and disables the button if the product isn't available
//  - gives each "Add to cart" button a click listener that calls addToCart(product.id)
//  - shows #no-results when the list is empty


// 4. ADD TO CART
// TODO: write a function addToCart(id) that:
//  - finds the product with that id (hint: find)
//  - if it's already in the cart, adds 1 to its quantity
//  - otherwise, pushes it into the cart with quantity: 1
//  - then calls renderCart()


// 5. SHOW THE CART
// TODO: write a function renderCart() that:
//  - clears #cart-items
//  - shows #cart-empty and disables #checkout when the cart is empty
//  - creates one .cart-item per cart item (copy the sample in index.html)
//  - each item's total = price × quantity
//  - updates #cart-count with the total number of items (add up the quantities!)
//  - calls updateSummary()


// 6. QUANTITY AND REMOVE BUTTONS
// TODO: make + increase the quantity, − decrease it,
// and remove the item when its quantity reaches 0.
// TODO: make the ✕ button remove the item completely.
// Remember to call renderCart() after every change.


// 7. ORDER SUMMARY
// TODO: write a function updateSummary() that:
//  - calculates the subtotal (price × quantity for every item)
//  - delivery is ₦0 if the subtotal is ₦10,000 or more, otherwise ₦1,000
//    (and ₦0 if the cart is empty)
//  - shows "Add ₦___ more for free delivery" or "You get free delivery! 🎉"
//  - total = subtotal + delivery
// Tip: (2500).toLocaleString() gives "2,500"


// 8. SEARCH AND CATEGORY FILTERS
// TODO: when the user types in #search, show only matching products.
// TODO: when a .filter-btn is clicked, show only that category ("All" shows everything),
//       and move the "active" class to the clicked button.


// 9. CLEAR CART AND CHECKOUT
// TODO: #clear-cart empties the cart.
// TODO: #checkout shows a thank-you message with the total, then empties the cart.


// 10. START
// TODO: call renderProducts(products) and renderCart() when the page loads.

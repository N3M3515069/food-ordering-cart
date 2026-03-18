const menuItems = [
  { id: 1, name: "Burger", price: 100, emoji: "🍔", category: "fast" },
  { id: 2, name: "Pizza", price: 250, emoji: "🍕", category: "fast" },
  { id: 3, name: "Pasta", price: 180, emoji: "🍝", category: "fast" },
  { id: 4, name: "Fries", price: 90, emoji: "🍟", category: "fast" },
  { id: 5, name: "Sandwich", price: 120, emoji: "🥪", category: "fast" },
  { id: 6, name: "Hot Dog", price: 150, emoji: "🌭", category: "fast" },
  { id: 7, name: "Ice Cream", price: 80, emoji: "🍨", category: "dessert" },
  { id: 8, name: "Donut", price: 70, emoji: "🍩", category: "dessert" },
  { id: 9, name: "Sushi", price: 300, emoji: "🍣", category: "fast" },
  { id: 10, name: "Coffee", price: 60, emoji: "☕", category: "drink" },
  { id: 11, name: "Juice", price: 80, emoji: "🧃", category: "drink" },
  { id: 12, name: "Milkshake", price: 120, emoji: "🥤", category: "drink" },
  { id: 13, name: "Tea", price: 50, emoji: "🍵", category: "drink" },
];

let cart = [];
let currentCategory = "all";

function displayMenu(items = menuItems) {
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";

  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <div>${item.emoji}</div>
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
      <button onclick="addToCart(${item.id})">Add</button>
    `;

    menuDiv.appendChild(div);
  });
}
function filterCategory() {
  currentCategory = document.getElementById("category").value;
  applyFilters();
}

function searchItems() {
  applyFilters();
}

function applyFilters() {
  const query = document.getElementById("search").value.toLowerCase();

  let filtered = menuItems.filter(item =>
    item.name.toLowerCase().includes(query)
  );

  if (currentCategory !== "all") {
    filtered = filtered.filter(item => item.category === currentCategory);
  }

  displayMenu(filtered);
}

function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  const existing = cart.find(i => i.id === id);

  if (existing) existing.quantity++;
  else cart.push({ ...item, quantity: 1 });

  updateCart();
}
function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  item.quantity += delta;

  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  updateCart();
}

function updateCart() {
  const cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <p>${item.name} x ${item.quantity}</p>
      <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
    `;

    cartDiv.appendChild(div);
  });
   document.getElementById("total").innerText = total;
}

function toggleTheme() {
  const body = document.body;
  const btn = document.querySelector("header button");

  body.classList.toggle("dark");

  // change icon
  if (body.classList.contains("dark")) {
    btn.innerText = "🌙";
  } else {
    btn.innerText = "☀️";
  }
}

// init
displayMenu();
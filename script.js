
function showPage(id) {
  document.querySelectorAll('main section').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
  if (id === "wishlist") loadWishlist();
  if (id === "orders") loadOrders();
  updateMenu();
}

// Update menu visibility based on login status
function updateMenu() {
  const user = JSON.parse(localStorage.getItem("userLogged"));
  document.querySelector("a[onclick=\"showPage('login')\"]").parentElement.style.display = user ? "none" : "inline";
  document.querySelector("a[onclick='logout()']").parentElement.style.display = user ? "inline" : "none";
}

// Product data
const products = [
  { id: 1, name: 'Nike Running Shoes', price: 3599, img: 'shoe.webp' },
  { id: 2, name: 'Apple Watch Series 8', price: 32999, img: 'watch.jpeg' },
  { id: 3, name: "Men's Casual T-Shirt", price: 799, img: 'tshirt.webp' },
  { id: 4, name: 'Bluetooth Headphones', price: 2499, img: 'boat-airdopes.avif' },
  { id: 5, name: 'Designer Handbag', price: 4999, img: 'bag.avif' },
  { id: 6, name: 'Sunglasses', price: 1299, img: 'glass.webp' },
  { id: 7, name: 'Bracelet', price: 400, img: 'bra.jpeg' },
  { id: 8, name: 'Shorts', price: 239, img: 'shorts.webp' },
  { id: 9, name: 'Slippers', price: 489, img: 'sllper.jpg' },
  { id: 10, name: 'Men’s Wear', price: 399, img: 'men wear.avif' },
  { id: 11, name: 'Casual Men’s Shirt', price: 239, img: 'men.jpeg' },
  { id: 12, name: 'Belt', price: 342, img: 'bet.webp' },
];

// Render product list
const productList = document.getElementById("productList");
productList.innerHTML = products.map(p => `
  <div class='product'>
    <img src="${p.img}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p><b>₹${p.price}</b></p>
    <button onclick="toggleWishlist(${p.id})">💖 Wishlist</button>
    <button onclick="addToOrders(${p.id})">🛒 Buy Now</button>
  </div>
`).join('');

// Wishlist logic
function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function toggleWishlist(id) {
  let wishlist = getWishlist();
  const product = products.find(p => p.id === id);
  const index = wishlist.findIndex(p => p.id === id);

  if (index > -1) {
    wishlist.splice(index, 1);
    alert(`${product.name} removed!`);
  } else {
    wishlist.push(product);
    alert(`${product.name} added!`);
  }

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  loadWishlist();
}

function loadWishlist() {
  const items = getWishlist();
  const div = document.getElementById("wishlistItems");

  if (items.length === 0) {
    div.innerHTML = "<p>No items in wishlist.</p>";
    return;
  }

  div.innerHTML = items.map(p => `
    <div class="wishlist-item">
      <img src="${p.img}" alt="${p.name}">
      <div><h4>${p.name}</h4><p>₹${p.price}</p></div>
      <button onclick="toggleWishlist(${p.id})">❌ Remove</button>
    </div>
  `).join('');
}

// Register form
document.getElementById("registerForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pass = document.getElementById("regPass").value;
  const confirm = document.getElementById("regConfirm").value;
  const msg = document.getElementById("regMsg");

  if (pass !== confirm) {
    msg.textContent = "Passwords do not match.";
    msg.style.color = "red";
  } else {
    localStorage.setItem("user", JSON.stringify({ name, email, pass }));
    msg.textContent = "Registered successfully!";
    msg.style.color = "green";
    e.target.reset();
  }
});

// Login form
document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPass").value;
  const msg = document.getElementById("loginMsg");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    msg.textContent = "No account found.";
    msg.style.color = "red";
  } else if (email === user.email && pass === user.pass) {
    msg.textContent = "Login successful!";
    msg.style.color = "green";
    localStorage.setItem("userLogged", JSON.stringify(user));
    updateMenu();
    showPage('products');
  } else {
    msg.textContent = "Invalid credentials.";
    msg.style.color = "red";
  }
});

// Logout
function logout() {
  localStorage.removeItem("userLogged");
  alert("Logged out successfully!");
  updateMenu();
  showPage('home');
}

// Contact form
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("contactMsg").textContent = "Message sent successfully!";
  e.target.reset();
});

// Sample order data with images
let orders = JSON.parse(localStorage.getItem("orders")) || [
  {
    id: 1,
    name: "Smart Watch",
    qty: 1,
    price: 1999,
    status: "processing",
    date: "2025-11-06",
    image: "watch.jpeg"
  },
  {
    id: 2,
    name: "Bluetooth Speaker",
    qty: 2,
    price: 1499,
    status: "delivered",
    date: "2025-11-04",
    image: "boat-airdopes.avif"
  },
  {
    id: 3,
    name: "Running Shoes",
    qty: 1,
    price: 2499,
    status: "shipped",
    date: "2025-11-05",
    image: "shoe.webp"
  },
  {
    id: 4,
    name: "Men's Casual T-Shirt",
    qty: 1,
    price: 799,
    status: "processing",
    date: "2025-11-05",
    image: "tshirt.webp"
  }

];
function loadOrders() {
  const container = document.getElementById("orderItems");
  container.innerHTML = "";

  if (orders.length === 0) {
    container.innerHTML = "<p>No orders yet. Start shopping!</p>";
    return;
  }

  orders.forEach(order => {
    const orderDiv = document.createElement("div");
    orderDiv.className = "order-card";

    // Default fallbacks for undefined fields
    const qty = order.qty || 1;
    const price = order.price || 0;
    const date = order.date || new Date().toISOString().split("T")[0];
    const status = order.status || "processing";

    orderDiv.innerHTML = `
      <img src="${order.image}" alt="${order.name}" class="order-img">
      <div class="order-info">
        <h3>${order.name}</h3>
        <p>Quantity: ${qty}</p>
        <p>Price: ₹${price}</p>
        <p>Date: ${date}</p>
        <p>Status: <span class="status ${status}">${status}</span></p>
        <div class="order-actions">
          ${status === "processing" ? `<button onclick="cancelOrder(${order.id})">Cancel</button>` : ""}
          <button onclick="removeOrder(${order.id})" class="remove-btn">❌ Remove</button>
        </div>
        <div class="progress">
          <div class="progress-bar ${status}"></div>
        </div>
      </div>
    `;
    container.appendChild(orderDiv);
  });
}
function removeOrder(id) {
  if (confirm("Are you sure you want to remove this order?")) {
    orders = orders.filter(o => o.id !== id);
    localStorage.setItem("orders", JSON.stringify(orders));
    loadOrders();
  }
}



// Add new order when user clicks Buy Now
function addToOrders(id) {
  const product = products.find(p => p.id === id);
  const newOrder = {
    id: Date.now(),
    name: product.name,
    qty: 1,
    price: product.price,
    status: "processing",
    date: new Date().toISOString().split("T")[0],
    image: product.img
  };
  orders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(orders));
  alert(`${product.name} added to your orders!`);
  loadOrders();
}

// Cancel order
function cancelOrder(id) {
  const order = orders.find(o => o.id === id);
  if (order && order.status === "processing") {
    order.status = "cancelled";
    localStorage.setItem("orders", JSON.stringify(orders));
    loadOrders();
  }
}

// Filter orders
function filterOrders() {
  const filter = document.getElementById("orderFilter").value;
  const container = document.getElementById("orderItems");
  const filtered = filter === "all" ? orders : orders.filter(o => o.status === filter);

  container.innerHTML = "";
  filtered.forEach(order => {
    const orderDiv = document.createElement("div");
    orderDiv.className = "order-card";
    orderDiv.innerHTML = `
      <img src="${order.image}" alt="${order.name}" class="order-img">
      <div class="order-info">
        <h3>${order.name}</h3>
        <p>Quantity: ${order.qty}</p>
        <p>Price: ₹${order.price}</p>
        <p>Date: ${order.date}</p>
        <p>Status: <span class="status ${order.status}">${order.status}</span></p>
      </div>
    `;
    container.appendChild(orderDiv);
  });
}

// Load orders when page starts
loadOrders();
updateMenu();

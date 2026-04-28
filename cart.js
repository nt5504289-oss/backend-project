let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cart-container");
const summaryEl = document.getElementById("cart-summary");
const countLabel = document.getElementById("cart-count-label");

function displayCart() {
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some products to get started</p>
        <a href="index.html" class="btn-primary-link">Browse Products</a>
      </div>
    `;
    summaryEl.innerHTML = "";
    countLabel.innerText = "";
    return;
  }

  countLabel.innerText = cart.length + " item" + (cart.length > 1 ? "s" : "");

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
      <div class="cart-item-info">
        <p class="cart-item-category">${item.category}</p>
        <h4>${item.name}</h4>
        <p class="cart-item-price">&#8377;${item.price.toLocaleString()}</p>
      </div>
      <button class="remove-btn" onclick="removeItem(${index})">&#10005;</button>
    `;
    container.appendChild(div);
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const savings = cart.reduce((sum, item) => sum + (item.oldPrice - item.price), 0);

  summaryEl.innerHTML = `
    <div class="summary-card">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal (${cart.length} items)</span><span>&#8377;${total.toLocaleString()}</span></div>
      <div class="summary-row savings"><span>You save</span><span>&#8377;${savings.toLocaleString()}</span></div>
      <div class="summary-row"><span>Shipping</span><span class="free-tag">FREE</span></div>
      <div class="summary-divider"></div>
      <div class="summary-row total"><span>Total</span><span>&#8377;${total.toLocaleString()}</span></div>
      <button class="place-order-btn" onclick="placeOrder()">Place Order</button>
      <a href="index.html" class="continue-shopping">Continue Shopping</a>
    </div>
  `;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function placeOrder() {
  const existing = JSON.parse(localStorage.getItem("orders")) || [];
  const updated = [...existing, ...cart];
  localStorage.setItem("orders", JSON.stringify(updated));
  localStorage.removeItem("cart");
  cart = [];
  alert("Order placed successfully!");
  displayCart();
}

displayCart();

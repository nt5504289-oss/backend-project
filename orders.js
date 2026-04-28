let orders = JSON.parse(localStorage.getItem("orders")) || [];

const container = document.getElementById("orders-container");
const countLabel = document.getElementById("orders-count-label");

function displayOrders() {
  container.innerHTML = "";

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📦</div>
        <h3>No orders yet</h3>
        <p>Place an order to see it here</p>
        <a href="index.html" class="btn-primary-link">Start Shopping</a>
      </div>
    `;
    return;
  }

  countLabel.innerText = orders.length + " item" + (orders.length > 1 ? "s" : "") + " ordered";

  const total = orders.reduce((sum, o) => sum + o.price, 0);

  orders.forEach((order, i) => {
    const div = document.createElement("div");
    div.className = "order-item";
    div.innerHTML = `
      <img src="${order.image}" alt="${order.name}" class="order-item-img" />
      <div class="order-item-info">
        <p class="cart-item-category">${order.category}</p>
        <h4>${order.name}</h4>
        <p class="cart-item-price">&#8377;${order.price.toLocaleString()}</p>
      </div>
      <span class="order-status">Delivered</span>
    `;
    container.appendChild(div);
  });

  const totalDiv = document.createElement("div");
  totalDiv.className = "orders-total";
  totalDiv.innerHTML = `<p>Total Spent: <strong>&#8377;${total.toLocaleString()}</strong></p>`;
  container.appendChild(totalDiv);
}

displayOrders();

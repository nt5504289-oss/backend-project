const products = [
  {
    id: 1,
    name: "Black Hoodie",
    price: 1200,
    oldPrice: 1600,
    category: "clothing",
    rating: 4.5,
    image: "https://i.pinimg.com/736x/17/a7/bf/17a7bf3b6bd5a3c70ab03db9227451a7.jpg",
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Snapback Cap",
    price: 300,
    oldPrice: 500,
    category: "accessories",
    rating: 4.2,
    image: "https://i.pinimg.com/736x/13/29/6a/13296a614d5d3f2523f5daa82ca3945f.jpg",
    badge: "New"
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    oldPrice: 2800,
    category: "electronics",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    badge: "Popular"
  },
  {
    id: 4,
    name: "Graphic Tee",
    price: 599,
    oldPrice: 899,
    category: "clothing",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
    badge: "Sale"
  },
  {
    id: 5,
    name: "Slim Joggers",
    price: 950,
    oldPrice: 1300,
    category: "clothing",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&q=80",
    badge: null
  },
  {
    id: 6,
    name: "Wireless Earbuds",
    price: 1499,
    oldPrice: 2000,
    category: "electronics",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80",
    badge: "Hot"
  },
  {
    id: 7,
    name: "Smart Watch",
    price: 3499,
    oldPrice: 4500,
    category: "electronics",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    badge: "New"
  },
  {
    id: 8,
    name: "Leather Wallet",
    price: 450,
    oldPrice: 699,
    category: "accessories",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80",
    badge: null
  },
  {
    id: 9,
    name: "Sunglasses",
    price: 799,
    oldPrice: 1100,
    category: "accessories",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
    badge: "Trending"
  },
  {
    id: 10,
    name: "Cargo Shorts",
    price: 749,
    oldPrice: 1050,
    category: "clothing",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=400&q=80",
    badge: null
  }
];

const container = document.getElementById("products");
let activeFilter = "all";

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  const btn = document.querySelector(`[data-id="${id}"]`);
  if (btn) {
    btn.innerText = "Added \u2713";
    btn.style.background = "#22c55e";
    setTimeout(() => {
      btn.innerText = "Add to Cart";
      btn.style.background = "";
    }, 1200);
  }

  updateCartCount();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.innerText = cart.length;
    badge.style.display = cart.length > 0 ? "inline-block" : "none";
  }
}

function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

function getDiscount(price, oldPrice) {
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "";
  for (let i = 0; i < full; i++) stars += '<span class="star filled">\u2605</span>';
  if (half) stars += '<span class="star half">\u2605</span>';
  for (let i = full + (half ? 1 : 0); i < 5; i++) stars += '<span class="star empty">\u2605</span>';
  return stars;
}

function displayProducts(items) {
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = '<div class="no-results"><p>No products found.</p></div>';
    return;
  }

  items.forEach(product => {
    const discount = getDiscount(product.price, product.oldPrice);
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
        <span class="discount-tag">-${discount}%</span>
      </div>
      <div class="card-content">
        <p class="category">${product.category}</p>
        <h3>${product.name}</h3>
        <div class="rating">
          <div class="stars">${renderStars(product.rating)}</div>
          <span class="rating-num">${product.rating}</span>
        </div>
        <div class="price-box">
          <span class="price">&#8377;${product.price.toLocaleString()}</span>
          <span class="old-price">&#8377;${product.oldPrice.toLocaleString()}</span>
        </div>
        <button data-id="${product.id}" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;

    container.appendChild(card);
  });
}

function setActiveFilter(btn, category) {
  document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = category;
}

function filterProducts(category, btn) {
  setActiveFilter(btn, category);
  const query = document.getElementById("searchInput").value.toLowerCase();
  let filtered = category === "all" ? products : products.filter(p => p.category === category);
  if (query) filtered = filtered.filter(p => p.name.toLowerCase().includes(query));
  displayProducts(filtered);
}

function searchProducts() {
  const value = document.getElementById("searchInput").value.toLowerCase();
  let filtered = activeFilter === "all" ? products : products.filter(p => p.category === activeFilter);
  filtered = filtered.filter(p => p.name.toLowerCase().includes(value));
  displayProducts(filtered);
}

displayProducts(products);
updateCartCount();

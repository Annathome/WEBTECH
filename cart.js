document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartCountEl = document.getElementById("cartCount");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");

  let productData = {};

  fetch("product.json")
    .then(res => res.json())
    .then(data => {
      productData = data;
      renderCart(); // Render cart after loading product info
    })
    .catch(err => {
      console.error("Error loading products.json:", err);
      renderCart(); // Fallback if file not found
    });

  // --- CART FUNCTIONS ---
  function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }

  function setCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateNavBadge();
  }

  function updateNavBadge() {
    const cart = getCart();
    const count = cart.reduce((s, it) => s + (it.quantity || 1), 0);
    if (cartCountEl) {
      cartCountEl.textContent = count;
      cartCountEl.style.display = count > 0 ? "inline-block" : "none";
    }
  }

  function formatCurrency(num) {
    return Number(num || 0).toLocaleString();
  }

  function getProductPrice(name) {
    for (const category in productData) {
      const found = productData[category].find(p => p.name === name);
      if (found) return found.price;
    }
    return 0;
  }

  function renderCart() {
    const cart = getCart();
    if (!cartItemsContainer) return;
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (!cart || cart.length === 0) {
      cartItemsContainer.innerHTML = `<p class="text-center mt-4">Your cart is empty.</p>`;
      if (cartTotalEl) cartTotalEl.textContent = "0";
      updateNavBadge();
      return;
    }

    cart.forEach((item, index) => {
      const realPrice = getProductPrice(item.name);
      const price = parseFloat(realPrice || item.price || 0);
      const qty = parseInt(item.quantity) || 1;
      const itemTotal = price * qty;
      total += itemTotal;

      const row = document.createElement("div");
      row.className = "cart-item d-flex align-items-center justify-content-between border-bottom py-3";
      row.innerHTML = `
        <div class="d-flex align-items-center">
          <img src="${item.image || 'images/default.png'}" 
               alt="${item.name}" 
               class="me-3" 
               style="width:100px; height:auto; object-fit:contain; border-radius:8px;">
          <div>
            <h5 class="mb-1 fw-semibold">${item.name}</h5>
            <p class="mb-1 text-muted small">${item.category || ""}</p>
            <p class="fw-bold mb-0">₱${formatCurrency(price)}</p>
          </div>
        </div>

        <div class="d-flex align-items-center gap-3">
          <div class="input-group input-group-sm" style="width:115px;">
            <button class="btn btn-outline-secondary btn-decrease" data-index="${index}" type="button">−</button>
            <input type="text" class="form-control text-center qty-input" data-index="${index}" value="${qty}" />
            <button class="btn btn-outline-secondary btn-increase" data-index="${index}" type="button">+</button>
          </div>
          <div class="text-end">
            <p class="mb-1">₱${formatCurrency(itemTotal)}</p>
            <button class="btn btn-sm btn-danger btn-remove" data-index="${index}">Remove</button>
          </div>
        </div>
      `;
      cartItemsContainer.appendChild(row);
    });

    if (cartTotalEl) cartTotalEl.textContent = formatCurrency(total);
    updateNavBadge();
  }

  // --- CART EVENT HANDLERS ---
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", (e) => {
      const cart = getCart();

      if (e.target.classList.contains("btn-increase")) {
        const index = e.target.dataset.index;
        cart[index].quantity = (parseInt(cart[index].quantity) || 1) + 1;
        setCart(cart);
      }

      if (e.target.classList.contains("btn-decrease")) {
        const index = e.target.dataset.index;
        const currentQty = parseInt(cart[index].quantity) || 1;
        cart[index].quantity = Math.max(1, currentQty - 1);
        setCart(cart);
      }

      if (e.target.classList.contains("btn-remove")) {
        const index = e.target.dataset.index;
        cart.splice(index, 1);
        setCart(cart);
      }
    });

    cartItemsContainer.addEventListener("input", (e) => {
      if (e.target.classList.contains("qty-input")) {
        const index = e.target.dataset.index;
        let newQty = parseInt(e.target.value);
        const cart = getCart();
        if (isNaN(newQty) || newQty < 1) newQty = 1;
        cart[index].quantity = newQty;
        setCart(cart);
      }
    });
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear the cart?")) {
        localStorage.removeItem("cart");
        renderCart();
        updateNavBadge();
      }
    });
  }

  if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    const cart = getCart();
    if (cart.length === 0) {
      alert("Oops! Your cart is empty. Go grab some awesome shoes! 😄");
      return;
    }

    // Calculate total
    let total = 0;
    cart.forEach(item => {
      const price = parseFloat(getProductPrice(item.name) || item.price || 0);
      const qty = parseInt(item.quantity) || 1;
      total += price * qty;
    });

    // Friendly checkout message
    alert(`Yay! 🎉 Your order has been placed successfully!\nTotal: ₱${formatCurrency(total)}\nThank you for shopping with us! 💖`);
    
    // Optionally, clear the cart after checkout
    localStorage.removeItem("cart");
    renderCart();
    updateNavBadge();
  });
}

const hamburger = document.getElementById('hamburger');
  const flyoverMenu = document.getElementById('flyoverMenu');
  const flyoverClose = document.getElementById('flyoverClose'); 

  if (hamburger && flyoverMenu) {
    hamburger.addEventListener('click', () => {
      flyoverMenu.classList.add('open');
      document.body.classList.add('no-scroll');
    });

    flyoverMenu.addEventListener('click', (e) => {
      if (e.target === flyoverMenu) {
        flyoverMenu.classList.remove('open');
        document.body.classList.remove('no-scroll');
      }
    });

    if (flyoverClose) {
      flyoverClose.addEventListener('click', () => {
        flyoverMenu.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    }

    flyoverMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        flyoverMenu.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    });
  }
  const cartCount = document.getElementById("cartCount");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cartCount) {
    cartCount.textContent = cart.length;
    cartCount.style.display = cart.length > 0 ? 'inline-block' : 'none';
  }

const favoriteHearts = document.querySelectorAll(".heart-icon");
const favCountEl = document.getElementById("favCount");
const topFavIcon = document.getElementById("favIcon");

// Load favorites from localStorage or start empty
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function updateFavoriteCount() {
  if (favCountEl) {
    favCountEl.textContent = favorites.length;
    favCountEl.style.display = favorites.length > 0 ? 'inline-block' : 'none';
  }
  if (topFavIcon) topFavIcon.classList.toggle("animate-fav");
}

// Initialize heart icons based on favorites
favoriteHearts.forEach(heart => {
  const productCard = heart.closest(".product-card");
  const productId = productCard?.querySelector("h4")?.textContent || '';

  // Set heart as favorited if already in favorites
  if (favorites.includes(productId)) heart.classList.add('favorited');

  heart.addEventListener('click', (e) => {
    e.preventDefault();
    if (!productId) return;

    if (favorites.includes(productId)) {
      favorites = favorites.filter(fav => fav !== productId);
      heart.classList.remove('favorited');
    } else {
      favorites.push(productId);
      heart.classList.add('favorited');
    }

    // Save updated favorites to localStorage
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoriteCount();
  });
});

// Initial count update
updateFavoriteCount();
});


document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartCountEl = document.getElementById("cartCount");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");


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
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    if (cartCountEl) {
      cartCountEl.textContent = count;
      cartCountEl.style.display = count > 0 ? "inline-block" : "none";
    }
  }

  function formatCurrency(num) {
    return num.toLocaleString();
  }

  function renderCart() {
    const cart = getCart();
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (!cart || cart.length === 0) {
      cartItemsContainer.innerHTML = `<p class="text-center mt-4">Your cart is empty.</p>`;
      cartTotalEl.textContent = "0";
      updateNavBadge();
      return;
    }

    cart.forEach((item, index) => {
      const itemTotal = (item.price || 0) * (item.quantity || 1);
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
            <p class="mb-0">Price: ₱${formatCurrency(item.price || 0)}</p>
          </div>
        </div>

        <div class="d-flex align-items-center gap-3">
          <div class="input-group input-group-sm" style="width:115px;">
            <button class="btn btn-outline-secondary btn-decrease" data-index="${index}" type="button">−</button>
            <input type="text" class="form-control text-center qty-input" data-index="${index}" value="${item.quantity || 1}" />
            <button class="btn btn-outline-secondary btn-increase" data-index="${index}" type="button">+</button>
          </div>
          <div class="text-end">
            <button class="btn btn-sm btn-danger btn-remove" data-index="${index}">Remove</button>
          </div>
        </div>
      `;
      cartItemsContainer.appendChild(row);
    });

    cartTotalEl.textContent = formatCurrency(total);
    updateNavBadge();
  }

  cartItemsContainer.addEventListener("click", (e) => {
    const idx = e.target.getAttribute("data-index");
    const cart = getCart();

    if (e.target.classList.contains("btn-increase")) {
      cart[idx].quantity = (cart[idx].quantity || 1) + 1;
      setCart(cart);
    } else if (e.target.classList.contains("btn-decrease")) {
      cart[idx].quantity = Math.max(1, (cart[idx].quantity || 1) - 1);
      setCart(cart);
    } else if (e.target.classList.contains("btn-remove")) {
      cart.splice(idx, 1);
      setCart(cart);
    }
  });

  cartItemsContainer.addEventListener("input", (e) => {
    if (e.target.classList.contains("qty-input")) {
      const idx = e.target.getAttribute("data-index");
      const val = parseInt(e.target.value || "1", 10);
      const qty = isNaN(val) || val < 1 ? 1 : val;
      const cart = getCart();
      cart[idx].quantity = qty;
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    }
  });

  clearCartBtn?.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear the cart?")) {
      localStorage.removeItem("cart");
      renderCart();
    }
  });

  checkoutBtn?.addEventListener("click", () => {
    const cart = getCart();
    if (!cart || cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    alert("Thank you for your purchase!\nYour order has been successfully placed.");
    localStorage.removeItem("cart");
    renderCart();
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "cart") renderCart();
  });

  renderCart();
});
  const hamburger = document.getElementById('hamburger');
  const flyoverMenu = document.getElementById('flyoverMenu');
  const flyoverClose = document.getElementById('flyoverClose');

  const toggleFlyover = (open) => {
    flyoverMenu.classList.toggle('open', open);
    document.body.classList.toggle('no-scroll', open);
  };

  if (hamburger && flyoverMenu) {
    hamburger.addEventListener('click', () => toggleFlyover(true));

    flyoverMenu.addEventListener('click', (e) => {
      if (e.target === flyoverMenu) toggleFlyover(false);
    });

    flyoverClose?.addEventListener('click', () => toggleFlyover(false));

    flyoverMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => toggleFlyover(false));
    });
  }

  const searchWrapper = document.getElementById("searchWrapper");
  const searchIcon = searchWrapper?.querySelector(".bi-search");
  const searchInput = document.getElementById("searchInput");

  if (searchIcon && searchInput) {
    searchIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      const isVisible = searchInput.style.display === "inline-block";
      searchInput.style.display = isVisible ? "none" : "inline-block";
      if (!isVisible) searchInput.focus();
    });

    searchInput.addEventListener("input", function () {
      const query = this.value.toLowerCase();
      document.querySelectorAll(".product-card").forEach(card => {
        const title = card.querySelector("h4")?.textContent.toLowerCase() || '';
        card.style.display = title.includes(query) ? 'block' : 'none';
      });
    });

    document.addEventListener("click", (e) => {
      if (!searchWrapper.contains(e.target)) searchInput.style.display = "none";
    });
  }

  const cartCount = document.getElementById("cartCount");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cartCount) {
    cartCount.textContent = cart.length;
    cartCount.style.display = cart.length > 0 ? 'inline-block' : 'none';
  }

  const favoriteHearts = document.querySelectorAll(".heart-icon");
  const favCountEl = document.getElementById("favCount");
  const topFavIcon = document.getElementById("favIcon");
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  const updateFavoriteCount = () => {
    if (favCountEl) {
      favCountEl.textContent = favorites.length;
      favCountEl.style.display = favorites.length > 0 ? 'inline-block' : 'none';
    }
    topFavIcon?.classList.toggle("animate-fav");
  };

  favoriteHearts.forEach(heart => {
    const productCard = heart.closest(".product-card");
    const productId = productCard?.querySelector("h4")?.textContent || '';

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

      localStorage.setItem('favorites', JSON.stringify(favorites));
      updateFavoriteCount();
    });
  });

  updateFavoriteCount();


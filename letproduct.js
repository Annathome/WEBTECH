
document.addEventListener("DOMContentLoaded", () => {
  console.log("letproduct.js loaded");

  const addBtn = document.getElementById("addToCartBtn");
  const buyBtn = document.getElementById("buyNowBtn");
  const cartCountEl = document.getElementById("cartCount");

  function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }

  function setCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadge();
  }

  function updateCartBadge() {
    const count = getCart().reduce((sum, item) => sum + (item.quantity || 1), 0);
    if (cartCountEl) {
      cartCountEl.textContent = count;
      cartCountEl.style.display = count > 0 ? "inline-block" : "none";
    }
  }

  updateCartBadge();

  window.addEventListener("storage", (e) => {
    if (e.key === "cart") updateCartBadge();
  });

  function parsePriceString(priceStr) {
    if (!priceStr) return 0;
    const digits = priceStr.replace(/[^\d]/g, "");
    return digits ? parseInt(digits, 10) : 0;
  }

  function getCurrentProduct() {
    const title = document.getElementById("product-title")?.textContent?.trim()
      || document.querySelector("h2.fw-bold")?.textContent?.trim()
      || document.querySelector("h2")?.textContent?.trim()
      || document.querySelector("h4")?.textContent?.trim()
      || "Nike Product";

    const priceText = document.getElementById("product-price")?.textContent
      || document.querySelector(".text-dark.fw-bold")?.textContent
      || Array.from(document.querySelectorAll("h4, p, span"))
        .map(n => n.textContent)
        .find(t => t && t.includes("₱")) || "₱0";

    const image = document.getElementById("product-image")?.src
      || document.querySelector(".img-fluid")?.src || "";

    const category = document.getElementById("product-category")?.textContent?.trim()
      || document.querySelector(".category")?.textContent?.trim()
      || "";

    const price = parsePriceString(priceText);

    return {
      id: (title + price + image).slice(0, 60),
      name: title,
      price: price,
      image: image,
      category: category,
      quantity: 1
    };
  }

  function addToCart(product) {
    const cart = getCart();
    const existingIndex = cart.findIndex(p => p.id === product.id);
    if (existingIndex > -1) {
      cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
    } else {
      cart.push(product);
    }
    setCart(cart);
  }

  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const product = getCurrentProduct();
      addToCart(product);
      alert("🛒 Item added to your cart!");
    });
  }

  if (buyBtn) {
    buyBtn.addEventListener("click", () => {
      alert("✅ Thank you for your purchase!\nYour order has been successfully placed.");
    });
  }

  
  const hamburger = document.getElementById('hamburger');
  const flyoverMenu = document.getElementById('flyoverMenu');
  const flyoverClose = document.getElementById('flyoverClose');

  const toggleFlyover = (open) => {
    flyoverMenu.classList.toggle('open', open);
    document.body.classList.toggle('no-scroll', open);
  };

  if (hamburger && flyoverMenu) {
    hamburger.addEventListener('click', () => toggleFlyover(true));
    flyoverClose?.addEventListener('click', () => toggleFlyover(false));
    flyoverMenu.addEventListener('click', (e) => {
      if (e.target === flyoverMenu) toggleFlyover(false);
    });
    flyoverMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => toggleFlyover(false));
    });
  }

  const searchWrapper = document.getElementById("searchWrapper");
  const searchIcon = searchWrapper?.querySelector(".bi-search");
  const searchInput = document.getElementById("searchInput");

  if (searchIcon && searchInput) {
    searchIcon.addEventListener("click", e => {
      e.stopPropagation();
      searchInput.style.display = searchInput.style.display === "none" ? "inline-block" : "none";
      if (searchInput.style.display === "inline-block") searchInput.focus();
    });

    searchInput.addEventListener("input", function() {
      const query = this.value.toLowerCase();
      document.querySelectorAll(".product-card").forEach(card => {
        const title = card.querySelector("h4")?.textContent.toLowerCase() || '';
        card.style.display = title.includes(query) ? 'block' : 'none';
      });
    });

    document.addEventListener("click", e => {
      if (!searchWrapper.contains(e.target)) searchInput.style.display = "none";
    });
  }

  const cartCount = document.getElementById("cartCount");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cartCount) {
    cartCount.textContent = cart.length;
    cartCount.style.display = cart.length > 0 ? 'inline-block' : 'none';
  }

  // ==========================
  // FAVORITES FUNCTIONALITY
  // ==========================
  const favoriteHearts = document.querySelectorAll(".heart-icon");
  const favCountEl = document.getElementById("favCount");
  const topFavIcon = document.getElementById("favIcon");

  // Load favorites from localStorage (if any)
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  function updateFavoriteCount() {
    if (favCountEl) {
      favCountEl.textContent = favorites.length;
      favCountEl.style.display = favorites.length > 0 ? 'inline-block' : 'none';
    }
    if (topFavIcon) topFavIcon.classList.toggle("animate-fav");
  }

  favoriteHearts.forEach(heart => {
    const productCard = heart.closest(".product-card");
    const productId = productCard?.querySelector("h4")?.textContent || '';

    // Initialize heart state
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
});



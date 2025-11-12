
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
});

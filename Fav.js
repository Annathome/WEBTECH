
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("favoritesContainer");
  const emptyMessage = document.getElementById("emptyMessage");
  const clearBtn = document.getElementById("clearFavoritesBtn");

  const allProducts = [
    { name: "Nike Shox R4", img: "images/lifestyle1.png", price: "₱8,595", link: "lifestyle1.html" },
    { name: "Nike Cortez Leather SE", img: "images/lifestyle2.png", price: "₱6,995", link: "lifestyle2.html" },
    { name: "Nike Dunk Low Retro Limited", img: "images/lifestyle3.png", price: "₱7,595", link: "lifestyle3.html" },
    { name: "Air Jordan 1 Low SE", img: "images/Aj1.png", price: "₱7,295", link: "jordan1.html" },
    { name: "Air Jordan 1 Retro Low", img: "images/Aj2.png", price: "₱8,595", link: "jordan2.html" },
    { name: "Luka 4 PF 'Hčerka'", img: "images/Aj3.png", price: "₱7,595", link: "jordan3.html" },
    { name: "Nike Zoom Fly 6", img: "images/running1.png", price: "₱9,395", link: "running1.html" },
    { name: "Nike Streakfly 2", img: "images/running2.png", price: "₱10,295", link: "running2.html" },
    { name: "Nike Alphafly 3", img: "images/running3.png", price: "₱14,495", link: "running3.html" }
  ];

  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  function renderFavorites() {
    container.innerHTML = "";
    if (favorites.length === 0) {
      emptyMessage.style.display = "block";
      return;
    }

    emptyMessage.style.display = "none";

    favorites.forEach(favName => {
      const product = allProducts.find(p => p.name === favName);
      if (product) {
        const row = document.createElement("div");
        row.classList.add("favorite-item");

        row.innerHTML = `
          <img src="${product.img}" alt="${product.name}">
          <div class="favorite-item-info">
            <div class="text">
              <h5>${product.name}</h5>
              <p>Price: ${product.price}</p>
            </div>
            <div class="buttons">
              <button class="buy-now">Buy Now</button>
              <button class="btn-remove">Remove</button>
            </div>
          </div>
        `;

        row.querySelector(".buy-now").addEventListener("click", () => {
          alert(`Thank you for purchasing "${product.name}" for ${product.price}!`);
          const index = favorites.indexOf(product.name);
          if (index > -1) {
            favorites.splice(index, 1);
            localStorage.setItem("favorites", JSON.stringify(favorites));
            renderFavorites();
          }
        });

        // Remove button
        row.querySelector(".btn-remove").addEventListener("click", () => {
          const index = favorites.indexOf(product.name);
          if (index > -1) {
            favorites.splice(index, 1);
            localStorage.setItem("favorites", JSON.stringify(favorites));
            renderFavorites();
          }
        });

        container.appendChild(row);
      }
    });

    updateFavoriteCount();
  }

  // Clear all favorites
  clearBtn?.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear your favorites?")) {
      localStorage.removeItem("favorites");
      favorites = [];
      renderFavorites();
      updateFavoriteCount();
    }
  });

  const cartCount = document.getElementById("cartCount");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cartCount) {
    cartCount.textContent = cart.length;
    cartCount.style.display = cart.length > 0 ? "inline-block" : "none";
  }

  const favCountEl = document.getElementById("favCount");
  const topFavIcon = document.getElementById("favIconLink");

  function updateFavoriteCount() {
    const fav = JSON.parse(localStorage.getItem("favorites")) || [];
    if (favCountEl) {
      favCountEl.textContent = fav.length;
      favCountEl.style.display = fav.length > 0 ? "inline-block" : "none";
    }
    if (topFavIcon) topFavIcon.classList.toggle("animate-fav");
  }

  const categoryItems = document.querySelectorAll(".category-item");
  const categoryGroups = document.querySelectorAll(".category-group");

  categoryItems.forEach(item => {
    item.addEventListener("click", () => {
      const selected = item.getAttribute("data-category");
      categoryGroups.forEach(group => {
        group.style.display = group.id === selected ? "flex" : "none";
      });
    });
  });

  const searchWrapper = document.getElementById("searchWrapper");
  const searchIcon = searchWrapper?.querySelector(".bi-search");
  const searchInput = document.getElementById("searchInput");

  if (searchIcon && searchInput) {
    searchIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      searchInput.style.display = searchInput.style.display === "none" ? "inline-block" : "none";
      if (searchInput.style.display === "inline-block") searchInput.focus();
    });

    searchInput.addEventListener("input", function() {
      const query = this.value.toLowerCase();
      document.querySelectorAll(".product-card").forEach(card => {
        const title = card.querySelector("h4").textContent.toLowerCase();
        card.style.display = title.includes(query) ? "block" : "none";
      });
    });

    document.addEventListener("click", (e) => {
      if (!searchWrapper.contains(e.target)) searchInput.style.display = "none";
    });
  }

  renderFavorites();
});

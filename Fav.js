document.addEventListener("DOMContentLoaded", () => {
  const favoritesContainer = document.getElementById("favoritesContainer");
  const emptyMessage = document.getElementById("emptyMessage");
  const clearBtn = document.getElementById("clearFavoritesBtn");
  const favCountEl = document.getElementById("favCount");
  const favIcon = document.getElementById("favIcon");
  const cartCount = document.getElementById("cartCount");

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
    favoritesContainer.innerHTML = "";
    if (favorites.length === 0) {
      emptyMessage.style.display = "block";
      updateFavoriteCount();
      return;
    }
    emptyMessage.style.display = "none";

    favorites.forEach(favName => {
      const product = allProducts.find(p => p.name === favName);
      if (product) {
        const item = document.createElement("div");
        item.classList.add("favorite-item");
        item.innerHTML = `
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

        item.querySelector(".buy-now").addEventListener("click", () => {
          alert(`Thank you for purchasing "${product.name}" for ${product.price}!`);
          removeFavorite(product.name);
        });

        item.querySelector(".btn-remove").addEventListener("click", () => removeFavorite(product.name));

        favoritesContainer.appendChild(item);
      }
    });

    updateFavoriteCount();
  }

  function removeFavorite(name) {
    favorites = favorites.filter(fav => fav !== name);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    renderFavorites();
  }

  clearBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear your favorites?")) {
      favorites = [];
      localStorage.removeItem("favorites");
      renderFavorites();
    }
  });

  function updateFavoriteCount() {
    favCountEl.textContent = favorites.length;
    favCountEl.style.display = favorites.length > 0 ? "inline-block" : "none";
    favIcon.classList.toggle("animate-fav", favorites.length > 0);
  }


  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartCount.textContent = cart.length;
  cartCount.style.display = cart.length > 0 ? "inline-block" : "none";


  const hamburger = document.getElementById('hamburger');
  const flyoverMenu = document.getElementById('flyoverMenu');
  const flyoverClose = document.getElementById('flyoverClose');

  hamburger?.addEventListener('click', () => {
    flyoverMenu.classList.add('open');
    document.body.classList.add('no-scroll');
  });

  flyoverMenu?.addEventListener('click', e => {
    if (e.target === flyoverMenu) closeFlyover();
  });

  flyoverClose?.addEventListener('click', closeFlyover);
  flyoverMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeFlyover));

  function closeFlyover() {
    flyoverMenu.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }


  const searchWrapper = document.getElementById("searchWrapper");
  const searchIcon = searchWrapper?.querySelector(".bi-search");
  const searchInput = document.getElementById("searchInput");

  searchIcon?.addEventListener("click", e => {
    e.stopPropagation();
    searchInput.style.display = searchInput.style.display === "none" ? "inline-block" : "none";
    if (searchInput.style.display === "inline-block") searchInput.focus();
  });

  searchInput?.addEventListener("input", function () {
    const query = this.value.toLowerCase();
    document.querySelectorAll(".product-card").forEach(card => {
      const title = card.querySelector("h4")?.textContent.toLowerCase() || '';
      card.style.display = title.includes(query) ? 'block' : 'none';
    });
  });

  document.addEventListener("click", e => {
    if (!searchWrapper.contains(e.target)) searchInput.style.display = "none";
  });

  renderFavorites();
});

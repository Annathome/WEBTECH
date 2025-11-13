document.addEventListener("DOMContentLoaded", () => {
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
});
e.display = title.includes(query) ? "block" : "none";
      
    document.addEventListener("click", (e) => {
      if (!searchWrapper.contains(e.target)) {
        searchInput.style.display = "none";
      }
    });
  

  const categoryItems = document.querySelectorAll('.category-item');
  const categoryGroups = document.querySelectorAll('.category-group');

  categoryItems.forEach(item => {
    item.addEventListener('click', () => {
      const selected = item.getAttribute('data-category');
      categoryGroups.forEach(group => {
        group.style.display = group.id === selected ? 'flex' : 'none';
      });
    });
  });


  const cartCount = document.getElementById("cartCount");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cartCount) {
    cartCount.textContent = cart.length;
    cartCount.style.display = cart.length > 0 ? "inline-block" : "none";
  }

  const favoriteHearts = document.querySelectorAll(".heart-icon");
  const favCountEl = document.getElementById("favCount");
  const topFavIcon = document.getElementById("favIcon");
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  function updateFavoriteCount() {
    if (favCountEl) {
      favCountEl.textContent = favorites.length;
      favCountEl.style.display = favorites.length > 0 ? "inline-block" : "none";
    }
    if (topFavIcon) topFavIcon.classList.toggle("animate-fav");
  }

  favoriteHearts.forEach((heart) => {
    const productCard = heart.closest(".product-card");
    if (!productCard) return;

    const productId = productCard.querySelector("h4").textContent;

    heart.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (favorites.includes(productId)) {
        favorites = favorites.filter(item => item !== productId);
        heart.classList.remove("favorited");
      } else {
        favorites.push(productId);
        heart.classList.add("favorited");
      }

      localStorage.setItem("favorites", JSON.stringify(favorites));
      updateFavoriteCount();
    });

    if (favorites.includes(productId)) heart.classList.add("favorited");
  });

  updateFavoriteCount();
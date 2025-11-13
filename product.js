document.addEventListener("DOMContentLoaded", () => {
 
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

  const hamburger = document.getElementById('hamburger');
  const flyoverMenu = document.getElementById('flyoverMenu');
  const flyoverClose = document.getElementById('flyoverClose'); // X button

  if (hamburger && flyoverMenu) {

    hamburger.addEventListener('click', () => {
      flyoverMenu.classList.add('open');
      document.body.classList.add('no-scroll'); // optional: prevent background scroll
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
document.addEventListener("DOMContentLoaded", () => {
 
  const shoeImages = document.querySelectorAll(".animated-image");
  let activeImg = null;
  const riseDuration = 6000;

  function showShoeByImage(img) {
    if (!img) return;
    shoeImages.forEach(other => {
      if (other !== img) {
        other.style.opacity = 0;
        other.style.display = "none";
      }
    });
    img.style.display = "block";
    img.style.opacity = 1;
    img.style.transform = "translateX(-50%) translateY(50%) rotate(-25deg)";
    img.style.animation = `rise ${riseDuration}ms ease-in-out forwards`;
    activeImg = img;
  }

  if (shoeImages[0]) showShoeByImage(shoeImages[0]);

  window.addEventListener("scroll", () => {
    const hero = document.getElementById("heroSection");
    const second = document.getElementById("secondSection");
    const scrollPos = window.scrollY;
    if (hero) hero.style.opacity = Math.max(1 - scrollPos / 400, 0);
    if (second) second.style.opacity = Math.min(scrollPos / 400, 1);
  });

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

  const favoriteHearts = document.querySelectorAll(".heart-icon");
  const favCountEl = document.getElementById("favCount");
  const topFavIcon = document.getElementById("favIcon");

  let favorites = [];
  localStorage.setItem("favorites", JSON.stringify(favorites));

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
});

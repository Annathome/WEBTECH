document.addEventListener("DOMContentLoaded", () => {

  const facebookLink = document.getElementById("facebook-link");
  const instagramLink = document.getElementById("instagram-link");

  if (facebookLink) {
    facebookLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.open("https://www.facebook.com/nike", "_blank");
    });
  }

  if (instagramLink) {
    instagramLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.open("https://www.instagram.com/nike", "_blank");
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        alert("Please fill in all required fields.");
        return;
      }

      const formContainer = document.getElementById("form-container");
      if (formContainer) formContainer.remove();

      const thankYouMessage = document.getElementById("thankYouMessage");
      if (thankYouMessage) thankYouMessage.classList.remove("d-none");
    });
  }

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

  const favoriteHearts = document.querySelectorAll(".heart-icon");
  const favCountEl = document.getElementById("favCount");
  const topFavIcon = document.getElementById("favIcon");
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

  window.addEventListener('scroll', () => {
    const hero = document.getElementById("heroSection");
    const second = document.getElementById("secondSection");
    const scrollPos = window.scrollY;
    if (hero) hero.style.opacity = Math.max(1 - scrollPos / 400, 0);
    if (second) second.style.opacity = Math.min(scrollPos / 400, 1);
  });
});

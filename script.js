document.addEventListener("DOMContentLoaded", () => {
  const animatedImages = document.querySelectorAll('.animated-image');

  function animateImages() {
    const scrollPos = window.scrollY;
    const isMobile = window.innerWidth <= 576;

    animatedImages.forEach(img => {
      const startPos = -30;
      const endPos = isMobile ? 500 : 1000;
      const scrollRange = 600;

      let progress = scrollPos / scrollRange;
      progress = Math.max(0, Math.min(1, progress));

      let curve = 1 - 4 * Math.pow(progress - 0.5, 2);
      curve = Math.max(0, Math.min(1, curve));

      const newY = startPos + curve * (endPos - startPos);
      img.style.transform = `translate(-50%, ${-newY}%) rotate(-25deg)`;

      img.style.opacity = curve;
    });

    requestAnimationFrame(animateImages);
  }

  animateImages();
});


  window.addEventListener("scroll", () => {
    const hero = document.getElementById("heroSection");
    const second = document.getElementById("secondSection");
    const scrollPos = window.scrollY;

    if (hero && second) {
      hero.style.opacity = Math.max(1 - scrollPos / 400, 0);
      second.style.opacity = Math.min(scrollPos / 400, 1);
    }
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

    if (favorites.includes(productId)) {
      heart.classList.add('favorited');
    }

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


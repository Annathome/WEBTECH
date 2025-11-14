document.addEventListener("DOMContentLoaded", () => {
const video = document.getElementById('heroVideo');
const tapLabel = document.getElementById('tapToPlay');
const heroSection = document.getElementById('heroSection'); // The video section

function enableSound() {
    video.muted = false; 
    video.play().catch(err => console.log("Playback failed:", err));
    
    window.removeEventListener('click', enableSound);
    window.removeEventListener('keydown', enableSound);
}

window.addEventListener('click', enableSound);
window.addEventListener('keydown', enableSound);

tapLabel.addEventListener('click', () => {
    video.play();            
    tapLabel.classList.add('hidden'); 
});

video.addEventListener('ended', () => {
    tapLabel.classList.remove('hidden');
});

window.addEventListener('scroll', () => {
    const heroBottom = heroSection.getBoundingClientRect().bottom;
    const halfway = window.innerHeight / 2;

    if (heroBottom <= halfway && !video.paused) {
        video.pause();
    } else if (heroBottom > halfway && video.paused) {
        video.play().catch(err => console.log("Playback failed:", err));
    }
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
});


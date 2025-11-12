document.addEventListener("DOMContentLoaded", () => {
  const circles = document.querySelectorAll(".circle");
  const desc = document.getElementById("description");
  const shoeImages = document.querySelectorAll(".animated-image");

  let activeImg = null;
  let pauseTimer = null;
  const riseDuration = 6000;
  const pauseAt = Math.floor(riseDuration / 4.5);

  function clearTimers() {
    clearTimeout(pauseTimer);
  }

  function findShoeByCircle(circle) {
    const file = circle.dataset.img.split("/").pop();
    return Array.from(shoeImages).find((img) => img.src.includes(file));
  }

  circles.forEach((circle) => {
    circle.addEventListener("click", () => {
      clearTimers();
      desc.classList.remove("fade-in");
      desc.classList.add("fade-out");

      if (activeImg) {
        activeImg.style.transition = "opacity 0.6s ease";
        activeImg.style.opacity = "0";
        setTimeout(() => {
          activeImg.style.display = "none";
          activeImg = null;
          startNewShoe(circle);
        }, 600);
      } else {
        startNewShoe(circle);
      }
    });
  });

  function startNewShoe(circle) {
    desc.textContent = circle.dataset.desc;
    const selectedImg = findShoeByCircle(circle);
    if (!selectedImg) return;

    shoeImages.forEach((img) => {
      if (img !== selectedImg) {
        img.style.opacity = "0";
        img.style.display = "none";
      }
    });

    selectedImg.style.display = "block";
    selectedImg.style.opacity = "1";
    selectedImg.style.animation = `rise ${riseDuration}ms ease forwards`;

    activeImg = selectedImg;

    pauseTimer = setTimeout(() => {
      if (activeImg === selectedImg) {
        selectedImg.style.animationPlayState = "paused";
      }
    }, pauseAt);

    desc.classList.add("fade-in");
  }

  window.scrollToNext = function () {
    document
      .getElementById("secondSection")
      .scrollIntoView({ behavior: "smooth" });
  };

  window.addEventListener("scroll", () => {
    const hero = document.getElementById("heroSection");
    const second = document.getElementById("secondSection");
    const scrollPos = window.scrollY;

    if (hero && second) {
      hero.style.opacity = Math.max(1 - scrollPos / 400, 0);
      second.style.opacity = Math.min(scrollPos / 400, 1);
    }
  });

  const categoryItems = document.querySelectorAll(".category-item");
  const categoryGroups = document.querySelectorAll(".category-group");

  categoryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const selected = item.getAttribute("data-category");
      categoryGroups.forEach((group) => {
        group.style.display = group.id === selected ? "flex" : "none";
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
    if (topFavIcon) {
      topFavIcon.classList.toggle("animate-fav");
    }
  }

  favoriteHearts.forEach((heart) => {
    const productCard = heart.closest(".product-card");
    const productId = productCard?.querySelector("h4")?.textContent;

    heart.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!productId) return;

      if (favorites.includes(productId)) {
        favorites = favorites.filter((item) => item !== productId);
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
  const searchWrapper = document.getElementById("searchWrapper");
  const searchIcon = searchWrapper?.querySelector(".bi-search");
  const searchInput = document.getElementById("searchInput");

  if (searchIcon && searchInput) {
    searchIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      searchInput.style.display =
        searchInput.style.display === "none" ? "inline-block" : "none";
      if (searchInput.style.display === "inline-block") searchInput.focus();
    });

    searchInput.addEventListener("input", function () {
      const query = this.value.toLowerCase();
      document.querySelectorAll(".product-card").forEach((card) => {
        const title = card.querySelector("h4").textContent.toLowerCase();
        card.style.display = title.includes(query) ? "block" : "none";
      });
    });

    document.addEventListener("click", (e) => {
      if (!searchWrapper.contains(e.target)) {
        searchInput.style.display = "none";
      }
    });
  }
});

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
    favCountEl.textContent = favorites.length;
    favCountEl.style.display = favorites.length > 0 ? "inline-block" : "none";
    topFavIcon.classList.toggle("animate-fav");
  }

  favoriteHearts.forEach((heart) => {
    const productCard = heart.closest(".product-card");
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

 
  const searchContainer = document.querySelector(".icon-group");
  const searchIcon = searchContainer.querySelector(".bi-search");
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search products...";
  searchInput.style.marginLeft = "10px";
  searchInput.style.padding = "3px 5px";
  searchInput.style.fontSize = "14px";
  searchInput.style.display = "none"; // hidden initially
  searchContainer.appendChild(searchInput);

  searchIcon.style.cursor = "pointer";
  searchIcon.addEventListener("click", () => {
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
});

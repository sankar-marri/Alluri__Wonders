/**
 * ALLURI WONDERS - Tourism Destinations Module
 */

const TourismModule = {
  favorites: new Set(),

  init() {
    this.loadFavorites();
    this.renderDestinations();
    this.setupCategoryFilters();
  },

  loadFavorites() {
    try {
      const stored = localStorage.getItem(CONFIG.storageKeys.favorites);
      if (stored) {
        this.favorites = new Set(JSON.parse(stored));
      }
    } catch (e) {
      this.favorites = new Set();
    }
    this.updateFavCounter();
  },

  saveFavorites() {
    localStorage.setItem(CONFIG.storageKeys.favorites, JSON.stringify(Array.from(this.favorites)));
    this.updateFavCounter();
  },

  updateFavCounter() {
    const counterEl = document.getElementById("fav-count-badge");
    if (counterEl) {
      counterEl.textContent = this.favorites.size;
    }
  },

  toggleFavorite(destId, event) {
    if (event) event.stopPropagation();

    if (this.favorites.has(destId)) {
      this.favorites.delete(destId);
      Utils.showToast("Removed from saved places", "info");
    } else {
      this.favorites.add(destId);
      Utils.showToast("Saved to your favourite destinations! ❤️", "success");
    }

    this.saveFavorites();
    this.renderDestinations();
  },

  renderDestinations(categoryFilter = "all") {
    const grid = document.getElementById("destinations-grid");
    if (!grid) return;

    let items = ALLURI_DATA.destinations;
    if (categoryFilter !== "all") {
      items = items.filter(d => {
        const cat = d.category.toLowerCase();
        if (categoryFilter === "waterfalls") return cat.includes("waterfall");
        if (categoryFilter === "caves") return cat.includes("cave") || cat.includes("geology");
        if (categoryFilter === "valleys") return cat.includes("valley") || cat.includes("hill");
        if (categoryFilter === "heritage") return cat.includes("heritage") || cat.includes("culture") || cat.includes("eco") || cat.includes("skill");
        return true;
      });
    }

    grid.innerHTML = items.map(dest => {
      const isFav = this.favorites.has(dest.id);
      return `
        <div class="glass-card destination-card">
          <div class="dest-img-wrap">
            <img src="${dest.image}" alt="${dest.name}" class="dest-img" loading="lazy">
            <span class="dest-tag-badge">${dest.tag}</span>
            <button class="dest-fav-btn ${isFav ? 'active' : ''}" 
                    title="${isFav ? 'Remove Favorite' : 'Add to Favorites'}"
                    onclick="TourismModule.toggleFavorite('${dest.id}', event)">
              ${isFav ? '❤️' : '🤍'}
            </button>
          </div>

          <div class="dest-content">
            <div class="dest-meta-row">
              <span class="dest-category">${dest.category}</span>
              <span class="dest-rating">⭐ ${dest.rating} <span style="color:#94a3b8; font-weight:normal;">(${dest.reviewsCount})</span></span>
            </div>

            <h3 class="dest-name">${dest.name}</h3>

            <div class="dest-location-info">
              <span>📍</span> <span>${dest.distance}</span>
            </div>

            <p class="dest-desc">${dest.description}</p>

            <div class="dest-footer-row">
              <span class="dest-timing-pill">⏱️ ${dest.timings.split("(")[0]}</span>
              <button class="btn btn-primary btn-sm" onclick="TourismModule.openDestinationModal('${dest.id}')">
                View Details &rarr;
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  },

  setupCategoryFilters() {
    const pills = document.querySelectorAll(".dest-filter-pill");
    pills.forEach(pill => {
      pill.addEventListener("click", () => {
        pills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        const cat = pill.dataset.category || "all";
        this.renderDestinations(cat);
      });
    });
  },

  openDestinationModal(destId) {
    const dest = ALLURI_DATA.destinations.find(d => d.id === destId);
    if (!dest) return;

    const modal = document.getElementById("destination-detail-modal");
    if (!modal) return;

    document.getElementById("dest-modal-title").textContent = dest.name;
    document.getElementById("dest-modal-img").src = dest.image;
    document.getElementById("dest-modal-tag").textContent = dest.tag;
    document.getElementById("dest-modal-cat").textContent = dest.category;
    document.getElementById("dest-modal-desc").textContent = dest.description;
    
    document.getElementById("dest-modal-distance").textContent = dest.distance;
    document.getElementById("dest-modal-besttime").textContent = dest.bestTime;
    document.getElementById("dest-modal-entry").textContent = dest.entryFee;
    document.getElementById("dest-modal-elevation").textContent = dest.elevation || "Variable";
    document.getElementById("dest-modal-reach").textContent = dest.howToReach;

    const highlightsList = document.getElementById("dest-modal-highlights");
    if (highlightsList && dest.highlights) {
      highlightsList.innerHTML = dest.highlights.map(h => `
        <li><span class="bullet">✦</span> <span>${h}</span></li>
      `).join("");
    }

    const guideBtn = document.getElementById("dest-modal-guide-btn");
    if (guideBtn) {
      guideBtn.onclick = () => {
        modal.classList.remove("active");
        SellerEmploymentModule.openGuideBookingModal(dest.name);
      };
    }

    modal.classList.add("active");
  },

  closeDestinationModal() {
    const modal = document.getElementById("destination-detail-modal");
    if (modal) modal.classList.remove("active");
  }
};

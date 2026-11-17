/**
 * ALLURI WONDERS - Tourism Destinations Module
 * Renders Top Tourist Places in Alluri horizontal carousel & detail modal
 */

const TourismModule = {
  favorites: new Set(),

  init() {
    this.loadFavorites();
    this.renderHorizontalStrip();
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
    const el = document.getElementById("nav-fav-badge");
    if (el) {
      el.textContent = this.favorites.size;
    }
  },

  toggleFavorite(destId, event) {
    if (event) event.stopPropagation();

    if (this.favorites.has(destId)) {
      this.favorites.delete(destId);
      Utils.showToast("Removed from wishlist", "info");
    } else {
      this.favorites.add(destId);
      Utils.showToast("Saved to favorites! ❤️", "success");
    }

    this.saveFavorites();
    this.renderHorizontalStrip();
    MarketplaceModule.renderProducts();
  },

  renderHorizontalStrip() {
    const container = document.getElementById("destinations-horizontal-strip");
    if (!container) return;

    container.innerHTML = ALLURI_DATA.destinations.map(d => `
      <div class="dest-mini-card" onclick="TourismModule.openDestinationModal('${d.id}')">
        <div class="dest-mini-img-wrap">
          <img src="${d.image}" alt="${d.name}" loading="lazy">
        </div>
        <div class="dest-mini-details">
          <div class="dest-mini-name">${d.name}</div>
          <div class="dest-mini-sub">${d.category} • ${d.distance}</div>
        </div>
      </div>
    `).join("");
  },

  scrollCarousel(direction) {
    const container = document.getElementById("destinations-horizontal-strip");
    if (!container) return;
    const scrollAmount = 260 * direction;
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  },

  openDestinationModal(destId) {
    const dest = ALLURI_DATA.destinations.find(d => d.id === destId);
    if (!dest) return;

    const modal = document.getElementById("destination-detail-modal");
    if (!modal) return;

    document.getElementById("dest-modal-title").textContent = dest.name;
    document.getElementById("dest-modal-img").src = dest.image;
    document.getElementById("dest-modal-tag").textContent = dest.category;
    document.getElementById("dest-modal-cat").textContent = `${dest.distance} from Vizag`;
    document.getElementById("dest-modal-desc").textContent = dest.description;
    document.getElementById("dest-modal-distance").textContent = dest.distance;
    document.getElementById("dest-modal-besttime").textContent = dest.bestTime || "Sep to Mar";
    document.getElementById("dest-modal-entry").textContent = dest.entryFee || "Free";
    document.getElementById("dest-modal-elevation").textContent = dest.elevation || "Variable";
    document.getElementById("dest-modal-reach").textContent = `Scenic Ghat road NH-516E or agency link; bus and cab services available.`;

    const highlightsList = document.getElementById("dest-modal-highlights");
    if (highlightsList) {
      highlightsList.innerHTML = `
        <li><span class="bullet">✦</span> <span>Rating: ⭐ ${dest.rating} (${dest.reviewsCount} reviews)</span></li>
        <li><span class="bullet">✦</span> <span>Timings: ${dest.timings || 'Open 24/7'}</span></li>
        <li><span class="bullet">✦</span> <span>Certified local eco-guides available</span></li>
      `;
    }

    modal.classList.add("active");
  },

  closeDestinationModal() {
    const modal = document.getElementById("destination-detail-modal");
    if (modal) modal.classList.remove("active");
  }
};

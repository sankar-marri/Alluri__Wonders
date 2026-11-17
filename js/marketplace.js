/**
 * ALLURI WONDERS - Marketplace & Market Trends Module
 */

const MarketplaceModule = {
  currentCategory: "all",
  currentSort: "featured",
  searchQuery: "",

  init() {
    this.renderMarketTrends();
    this.renderCategoryTabs();
    this.renderProducts();
    this.setupSortingAndFiltering();
  },

  /* ==========================================================================
     1. WEEKLY MARKET TRENDS (APMC / GCC BENCHMARK)
     ========================================================================== */
  renderMarketTrends() {
    const container = document.getElementById("market-trends-grid");
    if (!container) return;

    container.innerHTML = ALLURI_DATA.marketTrends.map(item => {
      const isUp = item.trend === "up";
      const isDown = item.trend === "down";
      const trendClass = isUp ? "trend-up" : (isDown ? "trend-down" : "trend-stable");
      const trendIcon = isUp ? "▲" : (isDown ? "▼" : "•");

      return `
        <div class="market-card">
          <div class="market-header">
            <div>
              <div class="market-item-title">${item.name}</div>
              <div class="market-category">${item.category}</div>
            </div>
            <span class="trend-badge ${trendClass}">${trendIcon} ${item.changePct}</span>
          </div>

          <div class="market-price-row">
            <span class="market-current-price">₹${item.currentPrice}</span>
            <span class="market-unit">${item.unit}</span>
            <span class="market-prev-price">₹${item.prevPrice}</span>
          </div>

          <p style="font-size:0.78rem; color:#94a3b8; line-height:1.4; margin-bottom:8px;">
            ${item.notes}
          </p>

          <div class="market-meta-row">
            <span>Market Demand: <strong style="color:#f8fafc;">${item.demand}</strong></span>
            <span class="market-source">${item.source.split("&")[0]}</span>
          </div>
        </div>
      `;
    }).join("");
  },

  /* ==========================================================================
     2. LOCAL PRODUCTS MARKETPLACE
     ========================================================================== */
  renderCategoryTabs() {
    const tabsContainer = document.getElementById("marketplace-category-tabs");
    if (!tabsContainer) return;

    tabsContainer.innerHTML = ALLURI_DATA.productCategories.map(cat => `
      <button class="category-tab-btn ${cat.id === this.currentCategory ? 'active' : ''}" 
              data-cat="${cat.id}"
              onclick="MarketplaceModule.filterCategory('${cat.id}')">
        <span>${this.getCategoryIcon(cat.id)}</span>
        <span>${cat.name}</span>
        <span class="category-count">${cat.count}</span>
      </button>
    `).join("");
  },

  getCategoryIcon(catId) {
    switch (catId) {
      case "all": return "🌿";
      case "coffee": return "☕";
      case "spices": return "🌶️";
      case "honey": return "🍯";
      case "millets": return "🌾";
      case "fruits-veggies": return "🍋";
      case "tribal-crafts": return "🎨";
      case "snacks": return "🍪";
      default: return "📦";
    }
  },

  filterCategory(catId) {
    this.currentCategory = catId;
    document.querySelectorAll(".category-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.cat === catId);
    });
    this.renderProducts();
  },

  setupSortingAndFiltering() {
    const sortSelect = document.getElementById("marketplace-sort-select");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        this.currentSort = e.target.value;
        this.renderProducts();
      });
    }

    const searchInput = document.getElementById("marketplace-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", Utils.debounce((e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderProducts();
      }, 250));
    }
  },

  renderProducts() {
    const grid = document.getElementById("products-grid");
    const countDisplay = document.getElementById("products-showing-count");
    if (!grid) return;

    let items = [...ALLURI_DATA.products];

    // Filter by Category
    if (this.currentCategory !== "all") {
      items = items.filter(p => p.category === this.currentCategory);
    }

    // Filter by Search Query
    if (this.searchQuery) {
      items = items.filter(p => 
        p.name.toLowerCase().includes(this.searchQuery) ||
        p.seller.toLowerCase().includes(this.searchQuery) ||
        p.description.toLowerCase().includes(this.searchQuery)
      );
    }

    // Sorting
    if (this.currentSort === "price-low") {
      items.sort((a, b) => a.price - b.price);
    } else if (this.currentSort === "price-high") {
      items.sort((a, b) => b.price - a.price);
    } else if (this.currentSort === "rating") {
      items.sort((a, b) => b.rating - a.rating);
    }

    if (countDisplay) {
      countDisplay.innerHTML = `Showing <strong>${items.length}</strong> authentic local products`;
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:60px 20px; color:#94a3b8;">
          <div style="font-size:2.5rem; margin-bottom:12px;">🔍</div>
          <h4 style="color:#f8fafc; margin-bottom:6px;">No products match your criteria</h4>
          <p>Try selecting another category or clear your search query.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = items.map(p => {
      const isFav = TourismModule.favorites.has(p.id);
      return `
        <div class="glass-card product-card">
          <div class="product-img-wrap">
            <img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy">
            <span class="product-badge-tag">${p.badge}</span>
            <button class="product-fav-btn ${isFav ? 'active' : ''}" 
                    title="Add to wishlist"
                    onclick="TourismModule.toggleFavorite('${p.id}', event)">
              ${isFav ? '❤️' : '🤍'}
            </button>
          </div>

          <div class="product-content">
            <div class="product-seller-info">
              <span>🌾</span> <span>${p.seller}</span>
            </div>

            <h4 class="product-title" title="${p.name}">${p.name}</h4>

            <div class="product-rating-row">
              <span class="product-rating-stars">⭐⭐⭐⭐⭐</span>
              <strong style="color:#fde047; font-size:0.85rem;">${p.rating}</strong>
              <span class="product-reviews-count">(${p.reviewsCount} verified buyers)</span>
            </div>

            <div class="product-price-row">
              <div>
                <span class="product-price">₹${p.price}</span>
                <span class="product-unit">/ ${p.unit}</span>
              </div>
              <span class="badge badge-emerald">In Stock</span>
            </div>

            <div class="product-action-row">
              <div class="quantity-stepper">
                <button class="qty-btn" onclick="MarketplaceModule.decrementQty('${p.id}')">-</button>
                <input type="text" id="qty-${p.id}" class="qty-input" value="1" readonly>
                <button class="qty-btn" onclick="MarketplaceModule.incrementQty('${p.id}')">+</button>
              </div>
              
              <button class="btn btn-primary btn-sm btn-add-cart" onclick="MarketplaceModule.addToCart('${p.id}')">
                <span>🛒</span> Add to Cart
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  },

  incrementQty(productId) {
    const input = document.getElementById(`qty-${productId}`);
    if (input) {
      let val = parseInt(input.value) || 1;
      if (val < 10) input.value = val + 1;
    }
  },

  decrementQty(productId) {
    const input = document.getElementById(`qty-${productId}`);
    if (input) {
      let val = parseInt(input.value) || 1;
      if (val > 1) input.value = val - 1;
    }
  },

  addToCart(productId) {
    const product = ALLURI_DATA.products.find(p => p.id === productId);
    if (!product) return;

    const input = document.getElementById(`qty-${productId}`);
    const quantity = input ? parseInt(input.value) || 1 : 1;

    CartModule.addItem(product, quantity);
  }
};

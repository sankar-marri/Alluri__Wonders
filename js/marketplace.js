/**
 * ALLURI WONDERS - Marketplace Engine
 * Renders Category Sidebar, Filter Tabs, and White Product Cards
 */

const MarketplaceModule = {
  activeCategory: "all",
  searchQuery: "",

  init() {
    this.renderSidebarCategories();
    this.renderCategoryPills();
    this.renderMarketTrendsTable();
    this.renderProducts();
    this.setupListeners();
  },

  renderSidebarCategories() {
    const container = document.getElementById("sidebar-categories-list");
    if (!container) return;

    container.innerHTML = ALLURI_DATA.sidebarCategories.map(cat => `
      <div class="sidebar-cat-item ${this.activeCategory === cat.id ? 'active' : ''}" 
           onclick="MarketplaceModule.selectCategory('${cat.id}')">
        <span>${cat.icon} ${cat.name}</span>
        <span class="sidebar-cat-count">(${cat.count})</span>
      </div>
    `).join("");
  },

  renderCategoryPills() {
    const container = document.getElementById("marketplace-cat-pills");
    if (!container) return;

    container.innerHTML = ALLURI_DATA.productCategories.map(cat => `
      <button class="cat-pill-btn ${this.activeCategory === cat.id ? 'active' : ''}" 
              onclick="MarketplaceModule.selectCategory('${cat.id}')">
        ${cat.name}
      </button>
    `).join("");
  },

  selectCategory(catId) {
    this.activeCategory = catId;
    this.renderSidebarCategories();
    this.renderCategoryPills();
    this.renderProducts();
  },

  renderMarketTrendsTable() {
    const tbody = document.getElementById("market-trends-tbody");
    if (!tbody) return;

    tbody.innerHTML = ALLURI_DATA.marketTrends.map(item => `
      <tr>
        <td>
          <div class="market-produce-cell">
            <img src="${item.image}" alt="${item.name}" class="market-produce-thumb">
            <strong>${item.name}</strong>
          </div>
        </td>
        <td style="color:#fde047; font-weight:700;">${item.todayPrice}</td>
        <td>
          <span class="trend-pill ${item.trend}">${item.trendText}</span>
        </td>
      </tr>
    `).join("");
  },

  renderProducts() {
    const grid = document.getElementById("white-products-grid");
    if (!grid) return;

    let items = [...ALLURI_DATA.products];

    if (this.activeCategory !== "all") {
      items = items.filter(p => p.category === this.activeCategory);
    }

    if (this.searchQuery) {
      items = items.filter(p => p.name.toLowerCase().includes(this.searchQuery) || p.tag.toLowerCase().includes(this.searchQuery));
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align:center; padding:30px; color:#94a3b8; font-size:0.85rem;">
          No products found in this category.
        </div>
      `;
      return;
    }

    grid.innerHTML = items.map(p => {
      const isFav = TourismModule.favorites.has(p.id);
      return `
        <div class="white-product-card">
          <button class="white-card-fav-btn ${isFav ? 'active' : ''}" 
                  title="Add to wishlist" 
                  onclick="TourismModule.toggleFavorite('${p.id}', event)">
            ${isFav ? '❤️' : '🤍'}
          </button>

          <div class="white-card-img-wrap">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
          </div>

          <div class="white-card-title">${p.name}</div>
          <div class="white-card-subtag">${p.tag}</div>

          <div class="white-card-price-row">
            <span class="white-card-price">₹${p.price}</span>
            <span class="white-card-unit">/ ${p.unit}</span>
          </div>

          <div class="white-card-rating">
            <span style="color:#f59e0b;">★</span>
            <strong>${p.rating}</strong>
            <span>(${p.reviewsCount})</span>
          </div>

          <div class="white-card-actions">
            <div class="white-stepper">
              <button class="white-step-btn" onclick="MarketplaceModule.changeQty('${p.id}', -1)">-</button>
              <span class="white-step-val" id="qty-${p.id}">1</span>
              <button class="white-step-btn" onclick="MarketplaceModule.changeQty('${p.id}', 1)">+</button>
            </div>
            <button class="white-btn-add" onclick="MarketplaceModule.addToCart('${p.id}')">
              Add to Cart
            </button>
          </div>
        </div>
      `;
    }).join("");
  },

  changeQty(productId, delta) {
    const el = document.getElementById(`qty-${productId}`);
    if (!el) return;
    let val = parseInt(el.textContent) || 1;
    val += delta;
    if (val < 1) val = 1;
    if (val > 10) val = 10;
    el.textContent = val;
  },

  addToCart(productId) {
    const product = ALLURI_DATA.products.find(p => p.id === productId);
    if (!product) return;
    const qtyEl = document.getElementById(`qty-${productId}`);
    const qty = qtyEl ? parseInt(qtyEl.textContent) || 1 : 1;
    CartModule.addItem(product, qty);
  },

  setupListeners() {
    const searchInput = document.getElementById("market-search-box");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderProducts();
      });
    }

    const sortSelect = document.getElementById("market-sort-select");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        const val = e.target.value;
        if (val === "low") {
          ALLURI_DATA.products.sort((a, b) => a.price - b.price);
        } else if (val === "high") {
          ALLURI_DATA.products.sort((a, b) => b.price - a.price);
        } else if (val === "rating") {
          ALLURI_DATA.products.sort((a, b) => b.rating - a.rating);
        }
        this.renderProducts();
      });
    }
  }
};

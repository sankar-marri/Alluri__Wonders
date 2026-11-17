/**
 * ALLURI WONDERS - Main Application Orchestrator
 */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Core Modules
  WeatherModule.init();
  MapModule.init();
  TourismModule.init();
  MarketplaceModule.init();
  CartModule.init();
  CheckoutModule.init();
  AuthModule.init();
  SellerEmploymentModule.init();

  // Setup Global Nav and UI Listeners
  setupNavigation();
  setupUniversalSearch();
  setupKeyboardShortcuts();
});

function setupNavigation() {
  const mainNav = document.getElementById("main-navbar");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const navLinks = document.getElementById("nav-links-menu");

  // Sticky nav scroll styling
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      mainNav?.classList.add("scrolled");
    } else {
      mainNav?.classList.remove("scrolled");
    }
  });

  // Mobile menu toggle
  mobileToggle?.addEventListener("click", () => {
    navLinks?.classList.toggle("active");
  });

  // Close mobile menu when a nav link is clicked
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks?.classList.remove("active");
    });
  });

  // Profile button click
  const profileBtn = document.getElementById("nav-profile-btn");
  profileBtn?.addEventListener("click", () => {
    const user = AuthModule.getCurrentUser();
    if (user) {
      // User is logged in -> show quick menu or signout prompt
      const confirmLogout = confirm(`Signed in as ${user.name} (${user.role.toUpperCase()})\n\nClick OK to Sign Out, or Cancel to stay signed in.`);
      if (confirmLogout) {
        AuthModule.logout();
      }
    } else {
      AuthModule.openAuthModal("login");
    }
  });
}

function setupUniversalSearch() {
  const openSearchBtn = document.getElementById("nav-search-btn");
  const searchOverlay = document.getElementById("search-overlay");
  const searchInput = document.getElementById("universal-search-input");
  const searchCloseBtn = document.getElementById("search-close-btn");
  const resultsContainer = document.getElementById("search-results-list");

  openSearchBtn?.addEventListener("click", () => {
    searchOverlay?.classList.add("active");
    setTimeout(() => searchInput?.focus(), 100);
  });

  searchCloseBtn?.addEventListener("click", () => {
    searchOverlay?.classList.remove("active");
  });

  // Close when clicking overlay backdrop
  searchOverlay?.addEventListener("click", (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove("active");
    }
  });

  searchInput?.addEventListener("input", Utils.debounce((e) => {
    const q = e.target.value.toLowerCase().trim();
    if (!resultsContainer) return;

    if (!q) {
      resultsContainer.innerHTML = `<div style="text-align:center; padding:30px; color:#94a3b8;">Type to search destinations, caves, waterfalls, or tribal products...</div>`;
      return;
    }

    // Match destinations
    const matchedDestinations = ALLURI_DATA.destinations.filter(d => 
      d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
    );

    // Match products
    const matchedProducts = ALLURI_DATA.products.filter(p => 
      p.name.toLowerCase().includes(q) || p.seller.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );

    if (matchedDestinations.length === 0 && matchedProducts.length === 0) {
      resultsContainer.innerHTML = `<div style="text-align:center; padding:30px; color:#94a3b8;">No matches found for "<strong>${Utils.escapeHtml(q)}</strong>"</div>`;
      return;
    }

    let html = "";

    if (matchedDestinations.length > 0) {
      html += `<div style="font-size:0.8rem; font-weight:700; color:#34d399; margin:6px 0; text-transform:uppercase;">Destinations</div>`;
      matchedDestinations.slice(0, 4).forEach(d => {
        html += `
          <div class="search-result-item" onclick="searchOverlay.classList.remove('active'); TourismModule.openDestinationModal('${d.id}')">
            <img src="${d.image}" alt="${d.name}">
            <div class="search-result-info">
              <h4>${d.name}</h4>
              <span>📍 ${d.category} • ⭐ ${d.rating}</span>
            </div>
          </div>
        `;
      });
    }

    if (matchedProducts.length > 0) {
      html += `<div style="font-size:0.8rem; font-weight:700; color:#f59e0b; margin:10px 0 6px; text-transform:uppercase;">Local Marketplace Products</div>`;
      matchedProducts.slice(0, 4).forEach(p => {
        html += `
          <div class="search-result-item" onclick="searchOverlay.classList.remove('active'); MarketplaceModule.filterCategory('${p.category}'); window.location.hash='#marketplace';">
            <img src="${p.image}" alt="${p.name}">
            <div class="search-result-info">
              <h4>${p.name}</h4>
              <span>₹${p.price} / ${p.unit} • ${p.seller}</span>
            </div>
          </div>
        `;
      });
    }

    resultsContainer.innerHTML = html;
  }, 200));
}

function setupKeyboardShortcuts() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      // Close any active modal
      document.querySelectorAll(".modal-backdrop.active, .search-overlay.active").forEach(el => {
        el.classList.remove("active");
      });
      CartModule.closeDrawer();
    }
  });
}

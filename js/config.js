/**
 * ALLURI WONDERS - Configuration & Utilities
 */

const CONFIG = {
  appName: "ALLURI WONDERS",
  appTagline: "Eastern Ghats Tourism & Local Commerce Hub",
  district: "Alluri Sitarama Raju (ASR) District, AP",
  currencySymbol: "₹",
  storageKeys: {
    cart: "alluri_cart_v1",
    favorites: "alluri_favs_v1",
    user: "alluri_user_v1",
    orders: "alluri_orders_v1",
    theme: "alluri_theme_v1",
    lang: "alluri_lang_v1"
  },
  weatherApi: {
    // Open-Meteo endpoint (Free, no API key required, reliable for coordinates)
    endpoint: "https://api.open-meteo.com/v1/forecast",
    refreshIntervalMinutes: 30
  },
  deliveryRules: {
    freeDeliveryThreshold: 499,
    standardDeliveryFee: 49,
    farmerFundPercent: 1.0 // 1% contributed to tribal farmer welfare fund
  },
  apiBaseUrl: window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" 
    ? "http://localhost:5000/api" 
    : "/api"
};

/**
 * Utility functions
 */
const Utils = {
  formatCurrency(amount) {
    return `${CONFIG.currencySymbol}${Number(amount).toLocaleString('en-IN')}`;
  },

  showToast(message, type = "success", duration = 3200) {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast-item toast-${type} animate-slide-in`;
    
    let icon = "✓";
    if (type === "error") icon = "✕";
    if (type === "info") icon = "ℹ";
    if (type === "warning") icon = "⚠";

    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-message">${message}</span>
      <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("toast-fade-out");
      setTimeout(() => toast.remove(), 400);
    }, duration);
  },

  escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  },

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
};

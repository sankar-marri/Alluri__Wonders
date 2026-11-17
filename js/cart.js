/**
 * ALLURI WONDERS - Shopping Cart Module
 */

const CartModule = {
  items: [],

  init() {
    this.loadCart();
    this.updateCartUI();
  },

  loadCart() {
    try {
      const stored = localStorage.getItem(CONFIG.storageKeys.cart);
      if (stored) {
        this.items = JSON.parse(stored);
      }
    } catch (e) {
      this.items = [];
    }
  },

  saveCart() {
    localStorage.setItem(CONFIG.storageKeys.cart, JSON.stringify(this.items));
    this.updateCartUI();
  },

  addItem(product, quantity = 1) {
    const existingIndex = this.items.findIndex(item => item.id === product.id);

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        seller: product.seller,
        price: product.price,
        unit: product.unit,
        image: product.image,
        quantity: quantity
      });
    }

    this.saveCart();
    Utils.showToast(`Added ${quantity}x "${product.name}" to cart! 🛍️`, "success");

    // Open drawer briefly to show updated item
    this.openDrawer();
  },

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.saveCart();
    Utils.showToast("Product removed from cart", "info");
  },

  updateQuantity(productId, delta) {
    const item = this.items.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      this.removeItem(productId);
    } else {
      this.saveCart();
    }
  },

  clearCart() {
    this.items = [];
    this.saveCart();
  },

  getTotals() {
    const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const farmerFund = Math.round(subtotal * (CONFIG.deliveryRules.farmerFundPercent / 100));
    const deliveryFee = (subtotal === 0 || subtotal >= CONFIG.deliveryRules.freeDeliveryThreshold) ? 0 : CONFIG.deliveryRules.standardDeliveryFee;
    const grandTotal = subtotal + farmerFund + deliveryFee;
    const totalCount = this.items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      subtotal,
      farmerFund,
      deliveryFee,
      grandTotal,
      totalCount
    };
  },

  updateCartUI() {
    const totals = this.getTotals();

    // Update navbar badges
    const badgeCounters = document.querySelectorAll(".cart-count-badge");
    badgeCounters.forEach(b => {
      b.textContent = totals.totalCount;
      b.style.display = totals.totalCount > 0 ? "flex" : "none";
    });

    // Update Cart Drawer Items List
    const drawerList = document.getElementById("cart-drawer-items");
    const emptyState = document.getElementById("cart-drawer-empty");
    const footer = document.getElementById("cart-drawer-footer");

    if (drawerList && emptyState && footer) {
      if (this.items.length === 0) {
        drawerList.style.display = "none";
        emptyState.style.display = "block";
        footer.style.display = "none";
      } else {
        drawerList.style.display = "flex";
        emptyState.style.display = "none";
        footer.style.display = "flex";

        drawerList.innerHTML = this.items.map(item => `
          <div class="cart-item-row">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">₹${item.price} <span style="font-size:0.75rem; color:#94a3b8; font-weight:normal;">/ ${item.unit}</span></div>
              <div class="cart-item-actions">
                <div class="quantity-stepper" style="padding:1px;">
                  <button class="qty-btn" style="width:22px; height:22px; font-size:0.9rem;" onclick="CartModule.updateQuantity('${item.id}', -1)">-</button>
                  <span style="font-size:0.85rem; font-weight:700; width:24px; text-align:center;">${item.quantity}</span>
                  <button class="qty-btn" style="width:22px; height:22px; font-size:0.9rem;" onclick="CartModule.updateQuantity('${item.id}', 1)">+</button>
                </div>
                <button class="cart-item-remove" onclick="CartModule.removeItem('${item.id}')">Remove</button>
              </div>
            </div>
            <div style="text-align:right;">
              <strong style="color:#f8fafc; font-size:0.95rem;">₹${item.price * item.quantity}</strong>
            </div>
          </div>
        `).join("");

        // Totals display
        const subtotalEl = document.getElementById("cart-summary-subtotal");
        const fundEl = document.getElementById("cart-summary-fund");
        const shippingEl = document.getElementById("cart-summary-shipping");
        const totalEl = document.getElementById("cart-summary-total");
        const progressEl = document.getElementById("free-shipping-progress");
        const shippingNoticeEl = document.getElementById("free-shipping-notice");

        if (subtotalEl) subtotalEl.textContent = `₹${totals.subtotal}`;
        if (fundEl) fundEl.textContent = `+ ₹${totals.farmerFund}`;
        if (shippingEl) shippingEl.textContent = totals.deliveryFee === 0 ? "FREE" : `₹${totals.deliveryFee}`;
        if (totalEl) totalEl.textContent = `₹${totals.grandTotal}`;

        // Free shipping calculation
        if (progressEl && shippingNoticeEl) {
          const pct = Math.min(100, Math.round((totals.subtotal / CONFIG.deliveryRules.freeDeliveryThreshold) * 100));
          progressEl.style.width = `${pct}%`;

          if (totals.subtotal >= CONFIG.deliveryRules.freeDeliveryThreshold) {
            shippingNoticeEl.innerHTML = `🎉 You have unlocked <strong>FREE Delivery</strong> across ASR District!`;
          } else {
            const needed = CONFIG.deliveryRules.freeDeliveryThreshold - totals.subtotal;
            shippingNoticeEl.innerHTML = `Add <strong>₹${needed}</strong> more to unlock <strong>FREE Delivery</strong>!`;
          }
        }
      }
    }
  },

  openDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-drawer-overlay");
    if (drawer && overlay) {
      drawer.classList.add("active");
      overlay.classList.add("active");
    }
  },

  closeDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-drawer-overlay");
    if (drawer && overlay) {
      drawer.classList.remove("active");
      overlay.classList.remove("active");
    }
  }
};

/**
 * ALLURI WONDERS - Shopping Cart Module
 * Synchronized with the dashboard cart card and checkout modal
 */

const CartModule = {
  items: [],

  init() {
    this.loadCart();
    if (this.items.length === 0) {
      // Seed with reference screenshot items: Tomato (₹32), Ginger (₹98), Banana (₹36) = ₹154
      this.items = [
        {
          id: "prod-tomato",
          name: "Tomato",
          unit: "1 kg",
          price: 32,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=120&q=80"
        },
        {
          id: "prod-ginger",
          name: "Ginger",
          unit: "1 kg",
          price: 98,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=120&q=80"
        },
        {
          id: "prod-banana",
          name: "Banana",
          unit: "1 kg",
          price: 36,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=120&q=80"
        }
      ];
      this.saveCart();
    } else {
      this.renderCart();
    }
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
    this.renderCart();
  },

  addItem(product, quantity = 1) {
    const existing = this.items.find(i => i.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        unit: `1 ${product.unit || 'kg'}`,
        price: product.price,
        quantity: quantity,
        image: product.image
      });
    }
    this.saveCart();
    Utils.showToast(`Added ${quantity}x "${product.name}" to cart! 🛍️`, "success");
  },

  removeItem(productId) {
    this.items = this.items.filter(i => i.id !== productId);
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
    Utils.showToast("Cart cleared", "info");
  },

  getTotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getTotalCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  renderCart() {
    const total = this.getTotal();
    const count = this.getTotalCount();

    // Update Nav Badge
    const navBadge = document.getElementById("nav-cart-badge");
    if (navBadge) {
      navBadge.textContent = count;
      navBadge.style.display = count > 0 ? "flex" : "none";
    }

    // Update Cart Card Header
    const cartHeaderCount = document.getElementById("cart-header-count");
    if (cartHeaderCount) {
      cartHeaderCount.textContent = `Your Cart (${count})`;
    }

    // Update Total Display
    const totalEl = document.getElementById("dashboard-cart-total");
    if (totalEl) {
      totalEl.textContent = `₹${total}`;
    }

    // Update Items List on Dashboard Card
    const listEl = document.getElementById("dashboard-cart-items");
    if (!listEl) return;

    if (this.items.length === 0) {
      listEl.innerHTML = `
        <div style="text-align:center; padding:24px 10px; color:#94a3b8; font-size:0.8rem;">
          🛒 Your cart is empty.<br>Select fresh produce to add!
        </div>
      `;
      return;
    }

    listEl.innerHTML = this.items.map(item => `
      <div class="cart-compact-row">
        <div class="cart-row-left">
          <img src="${item.image}" alt="${item.name}" class="cart-row-thumb">
          <div>
            <div class="cart-row-name">${item.name}</div>
            <div class="cart-row-weight">${item.unit || '1 kg'}</div>
          </div>
        </div>
        <div class="cart-row-right">
          <span class="cart-row-price">₹${item.price * item.quantity}</span>
          <div class="cart-row-stepper">
            <button onclick="CartModule.updateQuantity('${item.id}', -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="CartModule.updateQuantity('${item.id}', 1)">+</button>
          </div>
          <span class="cart-row-del" onclick="CartModule.removeItem('${item.id}')" title="Remove">&times;</span>
        </div>
      </div>
    `).join("");
  },

  openCheckout() {
    CheckoutModule.openCheckout();
  }
};

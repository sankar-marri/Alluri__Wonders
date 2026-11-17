/**
 * ALLURI WONDERS - Checkout & Orders Management Module
 */

const CheckoutModule = {
  orders: [],

  init() {
    this.loadOrders();
  },

  loadOrders() {
    try {
      const stored = localStorage.getItem(CONFIG.storageKeys.orders);
      if (stored) {
        this.orders = JSON.parse(stored);
      }
    } catch (e) {
      this.orders = [];
    }
  },

  saveOrders() {
    localStorage.setItem(CONFIG.storageKeys.orders, JSON.stringify(this.orders));
  },

  openCheckout() {
    if (CartModule.items.length === 0) {
      Utils.showToast("Your cart is empty. Add authentic local products first!", "warning");
      return;
    }

    CartModule.closeDrawer();

    const modal = document.getElementById("checkout-modal");
    if (!modal) return;

    const totals = CartModule.getTotals();
    const subtotalEl = document.getElementById("checkout-subtotal");
    const fundEl = document.getElementById("checkout-fund");
    const shippingEl = document.getElementById("checkout-shipping");
    const totalEl = document.getElementById("checkout-grand-total");

    if (subtotalEl) subtotalEl.textContent = `₹${totals.subtotal}`;
    if (fundEl) fundEl.textContent = `+ ₹${totals.farmerFund}`;
    if (shippingEl) shippingEl.textContent = totals.deliveryFee === 0 ? "FREE" : `₹${totals.deliveryFee}`;
    if (totalEl) totalEl.textContent = `₹${totals.grandTotal}`;

    // Autofill user details if signed in
    const user = AuthModule.getCurrentUser();
    if (user) {
      const nameInput = document.getElementById("checkout-name");
      const phoneInput = document.getElementById("checkout-phone");
      if (nameInput && !nameInput.value) nameInput.value = user.name;
      if (phoneInput && !phoneInput.value && user.phone) phoneInput.value = user.phone;
    }

    modal.classList.add("active");
  },

  closeCheckout() {
    const modal = document.getElementById("checkout-modal");
    if (modal) modal.classList.remove("active");
  },

  processOrder(event) {
    if (event) event.preventDefault();

    const name = document.getElementById("checkout-name")?.value.trim();
    const phone = document.getElementById("checkout-phone")?.value.trim();
    const address = document.getElementById("checkout-address")?.value.trim();
    const mandal = document.getElementById("checkout-mandal")?.value;
    const pin = document.getElementById("checkout-pin")?.value.trim();
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked')?.value || "upi";

    if (!name || !phone || !address || !pin) {
      Utils.showToast("Please fill in all delivery details", "error");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      Utils.showToast("Please enter a valid 10-digit mobile number", "error");
      return;
    }

    const totals = CartModule.getTotals();
    const orderId = `ALW-${Date.now().toString().slice(-6)}`;
    const newOrder = {
      orderId,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }),
      customer: { name, phone, address, mandal, pin },
      items: [...CartModule.items],
      totals,
      paymentMethod,
      status: "Confirmed",
      trackingStep: 1, // 1: Confirmed, 2: Packed by Farmer, 3: Dispatched from Paderu, 4: Delivered
      estimatedDelivery: "2-3 business days (Rural Express)"
    };

    this.orders.unshift(newOrder);
    this.saveOrders();

    // Clear cart
    CartModule.clearCart();
    this.closeCheckout();

    // Show Confirmation Success Modal
    this.showSuccessModal(newOrder);
    Utils.showToast(`Order #${orderId} placed successfully! 🌿`, "success", 4000);
  },

  showSuccessModal(order) {
    const modal = document.getElementById("order-success-modal");
    if (!modal) return;

    document.getElementById("success-order-id").textContent = `#${order.orderId}`;
    document.getElementById("success-order-date").textContent = order.date;
    document.getElementById("success-order-total").textContent = `₹${order.totals.grandTotal}`;
    document.getElementById("success-order-payment").textContent = order.paymentMethod.toUpperCase();
    document.getElementById("success-order-dest").textContent = `${order.customer.address}, ${order.customer.mandal} (${order.customer.pin})`;

    modal.classList.add("active");
  },

  closeSuccessModal() {
    const modal = document.getElementById("order-success-modal");
    if (modal) modal.classList.remove("active");
  },

  openOrdersModal() {
    const modal = document.getElementById("orders-history-modal");
    if (!modal) return;

    const list = document.getElementById("orders-history-list");
    if (!list) return;

    if (this.orders.length === 0) {
      list.innerHTML = `
        <div style="text-align:center; padding:50px 20px; color:#94a3b8;">
          <div style="font-size:3rem; margin-bottom:12px;">📦</div>
          <h4 style="color:#f8fafc; margin-bottom:6px;">No past orders yet</h4>
          <p>Orders you place from local farmers and artisans will appear here.</p>
        </div>
      `;
    } else {
      list.innerHTML = this.orders.map(order => `
        <div class="order-tracking-card">
          <div class="order-tracking-header">
            <div>
              <div style="font-size:1.05rem; font-weight:800; color:#f8fafc;">Order #${order.orderId}</div>
              <div style="font-size:0.8rem; color:#94a3b8;">Placed on ${order.date} • ${order.paymentMethod.toUpperCase()}</div>
            </div>
            <div style="text-align:right;">
              <span class="badge badge-emerald">● ${order.status}</span>
              <div style="font-size:1.15rem; font-weight:800; color:#f59e0b; margin-top:4px;">₹${order.totals.grandTotal}</div>
            </div>
          </div>

          <!-- Order Timeline Stepper -->
          <div class="order-stepper">
            <div class="step-node completed">
              <div class="step-bullet">✓</div>
              <div class="step-label">Confirmed</div>
            </div>
            <div class="step-node ${order.trackingStep >= 2 ? 'completed' : ''}">
              <div class="step-bullet">${order.trackingStep >= 2 ? '✓' : '2'}</div>
              <div class="step-label">Packed by Farmer</div>
            </div>
            <div class="step-node ${order.trackingStep >= 3 ? 'completed' : ''}">
              <div class="step-bullet">${order.trackingStep >= 3 ? '✓' : '3'}</div>
              <div class="step-label">Paderu Dispatch</div>
            </div>
            <div class="step-node ${order.trackingStep >= 4 ? 'completed' : ''}">
              <div class="step-bullet">${order.trackingStep >= 4 ? '✓' : '4'}</div>
              <div class="step-label">Delivered</div>
            </div>
          </div>

          <div style="background:rgba(8,23,14,0.6); padding:12px 14px; border-radius:8px; font-size:0.85rem; color:#cbd5e1; margin-top:14px;">
            <strong style="color:#10b981;">Items (${order.items.length}):</strong> 
            ${order.items.map(i => `${i.name} (x${i.quantity})`).join(", ")}
          </div>
        </div>
      `).join("");
    }

    modal.classList.add("active");
  },

  closeOrdersModal() {
    const modal = document.getElementById("orders-history-modal");
    if (modal) modal.classList.remove("active");
  }
};

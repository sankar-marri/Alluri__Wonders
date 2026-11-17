/**
 * ALLURI WONDERS - Local Employment & Onboarding Module
 */

const SellerEmploymentModule = {
  applications: [],

  init() {
    this.renderEmploymentRoles();
  },

  renderEmploymentRoles() {
    const grid = document.getElementById("employment-roles-grid");
    if (!grid) return;

    grid.innerHTML = ALLURI_DATA.employmentRoles.map(role => `
      <div class="glass-card employment-card">
        <div class="emp-icon-box">
          ${this.getRoleIcon(role.id)}
        </div>
        
        <h3 class="emp-title">${role.title}</h3>
        <p class="emp-desc">${role.description}</p>

        <div class="emp-benefits-list">
          ${role.benefits.map(b => `
            <div class="emp-benefit-item">
              <span class="check-icon">✓</span>
              <span>${b}</span>
            </div>
          `).join("")}
        </div>

        <button class="btn btn-outline btn-sm" onclick="SellerEmploymentModule.openApplicationModal('${role.id}')">
          ${role.action} &rarr;
        </button>
      </div>
    `).join("");
  },

  getRoleIcon(roleId) {
    switch (roleId) {
      case "farmer": return "🌾";
      case "guide": return "🧭";
      case "delivery": return "🚚";
      case "artisan": return "🎨";
      default: return "🤝";
    }
  },

  openApplicationModal(defaultRoleId = "farmer") {
    const modal = document.getElementById("employment-application-modal");
    if (!modal) return;

    const select = document.getElementById("emp-role-select");
    if (select) select.value = defaultRoleId;

    modal.classList.add("active");
  },

  closeApplicationModal() {
    const modal = document.getElementById("employment-application-modal");
    if (modal) modal.classList.remove("active");
  },

  submitApplication(event) {
    if (event) event.preventDefault();

    const name = document.getElementById("emp-app-name")?.value.trim();
    const phone = document.getElementById("emp-app-phone")?.value.trim();
    const mandal = document.getElementById("emp-app-mandal")?.value;
    const village = document.getElementById("emp-app-village")?.value.trim();
    const role = document.getElementById("emp-role-select")?.value;
    const notes = document.getElementById("emp-app-notes")?.value.trim();

    if (!name || !phone || !village) {
      Utils.showToast("Please provide your Name, Mobile Number, and Village", "error");
      return;
    }

    const application = {
      appId: `EMP-${Date.now().toString().slice(-5)}`,
      name,
      phone,
      mandal,
      village,
      role,
      notes,
      date: new Date().toLocaleDateString("en-IN")
    };

    this.applications.push(application);
    this.closeApplicationModal();

    Utils.showToast(`Application submitted! ASR District facilitation desk will call you within 24 hours. 🌿`, "success", 5000);
  },

  openGuideBookingModal(destinationName) {
    const modal = document.getElementById("guide-booking-modal");
    if (!modal) return;

    const destInput = document.getElementById("guide-dest-name");
    if (destInput) destInput.value = destinationName || "Araku Valley";

    modal.classList.add("active");
  },

  closeGuideBookingModal() {
    const modal = document.getElementById("guide-booking-modal");
    if (modal) modal.classList.remove("active");
  },

  submitGuideBooking(event) {
    if (event) event.preventDefault();

    const name = document.getElementById("guide-booker-name")?.value.trim();
    const phone = document.getElementById("guide-booker-phone")?.value.trim();
    const dest = document.getElementById("guide-dest-name")?.value;
    const date = document.getElementById("guide-visit-date")?.value;

    if (!name || !phone || !date) {
      Utils.showToast("Please enter your name, contact phone, and visit date", "error");
      return;
    }

    this.closeGuideBookingModal();
    Utils.showToast(`Guide requested for ${dest} on ${date}! A certified local eco-guide has been notified. 🧭`, "success", 5000);
  }
};

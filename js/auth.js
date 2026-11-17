/**
 * ALLURI WONDERS - Authentication & Role-Based Profile Module
 */

const AuthModule = {
  currentUser: null,

  init() {
    this.loadUserSession();
    this.updateUserUI();
  },

  loadUserSession() {
    try {
      const stored = localStorage.getItem(CONFIG.storageKeys.user);
      if (stored) {
        this.currentUser = JSON.parse(stored);
      }
    } catch (e) {
      this.currentUser = null;
    }
  },

  getCurrentUser() {
    return this.currentUser;
  },

  saveUserSession(user) {
    this.currentUser = user;
    localStorage.setItem(CONFIG.storageKeys.user, JSON.stringify(user));
    this.updateUserUI();
  },

  updateUserUI() {
    const profileBtnText = document.getElementById("nav-user-text");
    const avatarPill = document.getElementById("nav-user-avatar");

    if (this.currentUser) {
      if (profileBtnText) profileBtnText.textContent = this.currentUser.name.split(" ")[0];
      if (avatarPill) avatarPill.textContent = this.currentUser.name.charAt(0).toUpperCase();
    } else {
      if (profileBtnText) profileBtnText.textContent = "Login / Sign Up";
      if (avatarPill) avatarPill.textContent = "👤";
    }
  },

  openAuthModal(defaultTab = "login") {
    const modal = document.getElementById("auth-modal");
    if (!modal) return;

    this.switchTab(defaultTab);
    modal.classList.add("active");
  },

  closeAuthModal() {
    const modal = document.getElementById("auth-modal");
    if (modal) modal.classList.remove("active");
  },

  switchTab(tabName) {
    const loginForm = document.getElementById("auth-login-form");
    const signupForm = document.getElementById("auth-signup-form");
    const loginTabBtn = document.getElementById("tab-btn-login");
    const signupTabBtn = document.getElementById("tab-btn-signup");

    if (tabName === "login") {
      if (loginForm) loginForm.style.display = "block";
      if (signupForm) signupForm.style.display = "none";
      if (loginTabBtn) loginTabBtn.classList.add("active");
      if (signupTabBtn) signupTabBtn.classList.remove("active");
    } else {
      if (loginForm) loginForm.style.display = "none";
      if (signupForm) signupForm.style.display = "block";
      if (loginTabBtn) loginTabBtn.classList.remove("active");
      if (signupTabBtn) signupTabBtn.classList.add("active");
    }
  },

  handleLogin(event) {
    if (event) event.preventDefault();

    const email = document.getElementById("login-email")?.value.trim();
    const pass = document.getElementById("login-password")?.value;

    if (!email || !pass) {
      Utils.showToast("Please enter email and password", "error");
      return;
    }

    // Sign in
    const user = {
      name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, l => l.toUpperCase()),
      email: email,
      role: "tourist",
      phone: "9876543210"
    };

    this.saveUserSession(user);
    this.closeAuthModal();
    Utils.showToast(`Welcome back, ${user.name}! 🌿`, "success");
  },

  handleSignup(event) {
    if (event) event.preventDefault();

    const name = document.getElementById("signup-name")?.value.trim();
    const email = document.getElementById("signup-email")?.value.trim();
    const phone = document.getElementById("signup-phone")?.value.trim();
    const pass = document.getElementById("signup-password")?.value;
    const role = document.querySelector('input[name="user-role"]:checked')?.value || "tourist";

    if (!name || !email || !pass || !phone) {
      Utils.showToast("Please fill in all registration fields", "error");
      return;
    }

    const user = {
      name,
      email,
      phone,
      role
    };

    this.saveUserSession(user);
    this.closeAuthModal();
    Utils.showToast(`Account created successfully! Welcome, ${name} (${role.toUpperCase()})! 🎉`, "success");
  },

  quickDemoLogin(role) {
    let demoUser = {
      name: "Ravi Teja",
      email: "ravi.tourist@alluri.gov.in",
      phone: "9848022338",
      role: "tourist"
    };

    if (role === "farmer") {
      demoUser = {
        name: "Korra Somanna",
        email: "somanna.farmer@araku.coop",
        phone: "9490184499",
        role: "farmer",
        village: "Dumbriguda, Araku Valley"
      };
    } else if (role === "guide") {
      demoUser = {
        name: "Pangi Appa Rao",
        email: "apparao.guide@asr-tourism.org",
        phone: "8912781122",
        role: "guide",
        license: "AP-ASR-TG-042"
      };
    } else if (role === "admin") {
      demoUser = {
        name: "ASR District Nodal Officer",
        email: "admin@alluriwonders.in",
        phone: "08935252200",
        role: "admin"
      };
    }

    this.saveUserSession(demoUser);
    this.closeAuthModal();
    Utils.showToast(`Signed in as Demo ${demoUser.role.toUpperCase()}: ${demoUser.name} ✨`, "success");
  },

  logout() {
    this.currentUser = null;
    localStorage.removeItem(CONFIG.storageKeys.user);
    this.updateUserUI();
    Utils.showToast("Signed out safely", "info");
  }
};

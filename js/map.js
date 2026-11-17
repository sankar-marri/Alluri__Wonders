/**
 * ALLURI WONDERS - Interactive Leaflet & OpenStreetMap Module
 */

const MapModule = {
  map: null,
  markersLayer: null,
  activeFilter: "all",

  init() {
    const mapElement = document.getElementById("alluri-map");
    if (!mapElement) return;

    // Check if Leaflet is loaded
    if (typeof L === "undefined") {
      mapElement.innerHTML = `
        <div style="height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; color:#94a3b8; text-align:center; padding:20px;">
          <p style="font-size:1.1rem; color:#f8fafc; margin-bottom:8px;">🗺️ Interactive Map Initializing...</p>
          <p style="font-size:0.85rem;">Check your internet connection if OpenStreetMap tiles are loading.</p>
        </div>
      `;
      return;
    }

    // ASR District center approx [18.15, 82.75]
    this.map = L.map("alluri-map", {
      center: [18.15, 82.75],
      zoom: 9,
      minZoom: 8,
      maxZoom: 16,
      scrollWheelZoom: false
    });

    // Dark-themed CartoDB / OpenStreetMap tile layer
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 19
    }).addTo(this.map);

    this.markersLayer = L.layerGroup().addTo(this.map);

    this.renderMarkers();
    this.setupFilters();
  },

  renderMarkers(filterCategory = "all") {
    if (!this.markersLayer) return;
    this.markersLayer.clearLayers();

    const destinations = ALLURI_DATA.destinations;

    destinations.forEach(dest => {
      // Category filter check
      if (filterCategory !== "all") {
        const catLower = dest.category.toLowerCase();
        if (filterCategory === "waterfalls" && !catLower.includes("waterfall")) return;
        if (filterCategory === "caves" && !catLower.includes("cave") && !catLower.includes("geology")) return;
        if (filterCategory === "valleys" && !catLower.includes("valley") && !catLower.includes("hill")) return;
        if (filterCategory === "heritage" && !catLower.includes("heritage") && !catLower.includes("culture") && !catLower.includes("eco")) return;
      }

      // Custom HTML Marker Icon
      const customIcon = L.divIcon({
        className: "custom-map-pin",
        html: `
          <div style="
            background: linear-gradient(135deg, #10b981, #064e3b);
            border: 2px solid #f59e0b;
            color: #ffffff;
            width: 32px;
            height: 32px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.5);
            cursor: pointer;
          ">
            <span style="transform: rotate(45deg); font-size: 13px;">📍</span>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
      });

      const marker = L.marker(dest.coords, { icon: customIcon });

      const popupHtml = `
        <div class="map-popup-card">
          <img src="${dest.image}" alt="${dest.name}" class="map-popup-img">
          <div class="map-popup-title">${dest.name}</div>
          <div class="map-popup-cat">${dest.category} • ⭐ ${dest.rating}</div>
          <p style="font-size:0.75rem; color:#cbd5e1; margin-bottom:10px; line-height:1.4;">
            ${dest.distance}
          </p>
          <button class="map-popup-btn" onclick="TourismModule.openDestinationModal('${dest.id}')">
            Explore Destination &rarr;
          </button>
        </div>
      `;

      marker.bindPopup(popupHtml);
      this.markersLayer.addLayer(marker);
    });
  },

  setupFilters() {
    const filterButtons = document.querySelectorAll(".map-filter-btn");
    filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const category = btn.dataset.category || "all";
        this.renderMarkers(category);
      });
    });
  },

  resetView() {
    if (this.map) {
      this.map.setView([18.15, 82.75], 9);
      Utils.showToast("Map view reset to Alluri District", "info");
    }
  }
};

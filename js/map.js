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
        if (filterCategory === "heritage" && !catLower.includes("heritage") && !catLower.includes("culture") && !catLower.includes("eco") && !catLower.includes("skill")) return;
      }

      const isYtc = dest.id === "pedhabayalu-ytc";

      // Custom HTML Marker Icon
      const customIcon = L.divIcon({
        className: "custom-map-pin",
        html: `
          <div style="
            background: ${isYtc ? 'linear-gradient(135deg, #f59e0b, #b45309)' : 'linear-gradient(135deg, #10b981, #064e3b)'};
            border: 2px solid ${isYtc ? '#fde047' : '#f59e0b'};
            color: #ffffff;
            width: ${isYtc ? '36px' : '32px'};
            height: ${isYtc ? '36px' : '32px'};
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: ${isYtc ? '0 0 20px rgba(245, 158, 11, 0.8), 0 4px 12px rgba(0,0,0,0.6)' : '0 4px 12px rgba(0,0,0,0.5)'};
            cursor: pointer;
            z-index: ${isYtc ? 100 : 10};
          ">
            <span style="transform: rotate(45deg); font-size: ${isYtc ? '16px' : '13px'};">${isYtc ? '⭐' : '📍'}</span>
          </div>
        `,
        iconSize: isYtc ? [36, 36] : [32, 32],
        iconAnchor: isYtc ? [18, 36] : [16, 32],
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
  },

  flyToDestination(destId) {
    const dest = ALLURI_DATA.destinations.find(d => d.id === destId);
    if (!dest || !this.map) return;

    // Reset filter to 'all' so destination is visible
    this.renderMarkers("all");
    document.querySelectorAll(".map-filter-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.category === "all");
    });

    // Fly to coordinates with zoom
    this.map.flyTo(dest.coords, 12, { duration: 1.5 });

    // Open popup after animation
    setTimeout(() => {
      this.markersLayer.eachLayer(layer => {
        if (layer.getLatLng) {
          const latLng = layer.getLatLng();
          if (Math.abs(latLng.lat - dest.coords[0]) < 0.005 && Math.abs(latLng.lng - dest.coords[1]) < 0.005) {
            layer.openPopup();
          }
        }
      });
    }, 1600);

    Utils.showToast(`Navigated to ${dest.name} on the map! 📍`, "success");
  }
};

/**
 * ALLURI WONDERS - Leaflet Mini-Map Module
 * Fitted inside the Explore Alluri on Map card as shown in reference design
 */

const MapModule = {
  map: null,
  markersLayer: null,
  activeFilter: "all",

  init() {
    const mapElement = document.getElementById("alluri-map");
    if (!mapElement) return;

    if (typeof L === "undefined") {
      mapElement.innerHTML = `
        <div style="height:100%; display:flex; align-items:center; justify-content:center; color:#94a3b8; font-size:0.75rem;">
          🗺️ Loading Eastern Ghats Map...
        </div>
      `;
      return;
    }

    // Centered over Alluri District [18.22, 82.75]
    this.map = L.map("alluri-map", {
      center: [18.25, 82.72],
      zoom: 9,
      minZoom: 8,
      maxZoom: 16,
      zoomControl: false,
      attributionControl: false
    });

    // Dark styled satellite/terrain tile layer
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      maxZoom: 19
    }).addTo(this.map);

    this.markersLayer = L.layerGroup().addTo(this.map);

    this.renderMarkers("all");

    // Open Araku Valley popup by default after map loads (matching reference image!)
    setTimeout(() => {
      this.openDefaultPin("araku-valley");
    }, 800);
  },

  renderMarkers(categoryFilter = "all") {
    if (!this.markersLayer) return;
    this.markersLayer.clearLayers();

    ALLURI_DATA.destinations.forEach(dest => {
      const isYtc = dest.id === "pedhabayalu-ytc";
      const isAraku = dest.id === "araku-valley";

      if (categoryFilter !== "all") {
        const cat = dest.category.toLowerCase();
        if (categoryFilter === "waterfalls" && !cat.includes("waterfall")) return;
        if (categoryFilter === "caves" && !cat.includes("cave") && !cat.includes("wonder")) return;
        if (categoryFilter === "viewpoints" && !cat.includes("viewpoint") && !cat.includes("scenic")) return;
        if (categoryFilter === "tribal" && !cat.includes("cultural") && !cat.includes("skill") && !cat.includes("heritage")) return;
        if (categoryFilter === "ytc" && !isYtc) return;
      }

      const customIcon = L.divIcon({
        className: "custom-map-pin",
        html: `
          <div style="
            background: ${isYtc ? '#f59e0b' : (isAraku ? '#16a34a' : '#059669')};
            border: 2px solid #ffffff;
            color: #ffffff;
            width: 26px;
            height: 26px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.6);
            cursor: pointer;
          ">
            <span style="transform: rotate(45deg); font-size: 11px;">${isYtc ? '⭐' : '📍'}</span>
          </div>
        `,
        iconSize: [26, 26],
        iconAnchor: [13, 26],
        popupAnchor: [0, -26]
      });

      const marker = L.marker(dest.coords, { icon: customIcon });

      const popupHtml = `
        <div style="font-family:'Plus Jakarta Sans',sans-serif; width:170px; padding:2px;">
          <img src="${dest.image}" style="width:100%; height:75px; object-fit:cover; border-radius:6px; margin-bottom:4px;">
          <div style="font-size:0.85rem; font-weight:800; color:#0f172a; line-height:1.2;">${dest.name}</div>
          <div style="font-size:0.7rem; color:#16a34a; font-weight:600;">${dest.category}</div>
          <div style="font-size:0.7rem; color:#64748b; margin-top:2px;">⭐ ${dest.rating} (${dest.reviewsCount} reviews)</div>
          <button style="width:100%; margin-top:6px; padding:4px; font-size:0.7rem; font-weight:700; background:#16a34a; color:#fff; border:none; border-radius:4px; cursor:pointer;" onclick="TourismModule.openDestinationModal('${dest.id}')">
            View Details
          </button>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.destId = dest.id;
      this.markersLayer.addLayer(marker);
    });
  },

  openDefaultPin(destId) {
    this.markersLayer.eachLayer(layer => {
      if (layer.destId === destId) {
        layer.openPopup();
      }
    });
  },

  filterMarkers(category, btnElement) {
    document.querySelectorAll(".map-tag-btn").forEach(b => b.classList.remove("active"));
    if (btnElement) btnElement.classList.add("active");
    this.renderMarkers(category);
  },

  flyToDestination(destId) {
    const dest = ALLURI_DATA.destinations.find(d => d.id === destId);
    if (!dest || !this.map) return;

    this.renderMarkers("all");
    document.querySelectorAll(".map-tag-btn").forEach(b => b.classList.toggle("active", b.textContent.includes("All")));

    this.map.flyTo(dest.coords, 12, { duration: 1.2 });
    setTimeout(() => {
      this.markersLayer.eachLayer(layer => {
        if (layer.destId === destId) {
          layer.openPopup();
        }
      });
    }, 1300);

    Utils.showToast(`Navigated to ${dest.name} on the map! 📍`, "success");
  }
};

/**
 * ALLURI WONDERS - Live Weather Engine
 * Integrates Open-Meteo live API with graceful offline benchmark fallback
 */

const WeatherModule = {
  currentStationId: "araku",
  weatherCache: {},

  init() {
    this.renderTabs();
    this.loadStationWeather(this.currentStationId);
  },

  renderTabs() {
    const tabsContainer = document.getElementById("weather-station-tabs");
    if (!tabsContainer) return;

    tabsContainer.innerHTML = ALLURI_DATA.weatherStations.map(stn => `
      <button class="weather-tab-btn ${stn.id === this.currentStationId ? 'active' : ''}" 
              data-station="${stn.id}" 
              onclick="WeatherModule.switchStation('${stn.id}')">
        <span>📍</span> ${stn.name}
      </button>
    `).join("");
  },

  async switchStation(stationId) {
    this.currentStationId = stationId;
    
    // Update active tab buttons
    document.querySelectorAll(".weather-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.station === stationId);
    });

    await this.loadStationWeather(stationId);
  },

  async loadStationWeather(stationId) {
    const station = ALLURI_DATA.weatherStations.find(s => s.id === stationId);
    if (!station) return;

    // Show loading state or render immediately from benchmark, then update with live API if available
    this.renderWeatherDisplay(station, null, true);

    try {
      const url = `${CONFIG.weatherApi.endpoint}?latitude=${station.coords.lat}&longitude=${station.coords.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,surface_pressure&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata`;
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000); // 4s timeout

      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        this.renderWeatherDisplay(station, data, false);
      } else {
        this.renderWeatherDisplay(station, null, false);
      }
    } catch (err) {
      // Offline / network failure -> Render benchmark data
      this.renderWeatherDisplay(station, null, false);
    }
  },

  renderWeatherDisplay(station, liveData, isLoading) {
    const titleEl = document.getElementById("weather-station-name");
    const altEl = document.getElementById("weather-station-alt");
    const tempEl = document.getElementById("weather-temp-val");
    const condEl = document.getElementById("weather-cond-text");
    const rangeEl = document.getElementById("weather-temp-range");
    const sourceEl = document.getElementById("weather-data-source");

    const humidityEl = document.getElementById("weather-val-humidity");
    const windEl = document.getElementById("weather-val-wind");
    const pressureEl = document.getElementById("weather-val-pressure");
    const rainfallEl = document.getElementById("weather-val-rainfall");
    const forecastContainer = document.getElementById("weather-forecast-list");

    if (titleEl) titleEl.textContent = station.name;
    if (altEl) altEl.textContent = `Elevation: ${station.altitude} • ASR District, AP`;

    if (liveData && liveData.current) {
      const cur = liveData.current;
      const condition = this.interpretWeatherCode(cur.weather_code);
      
      if (tempEl) tempEl.textContent = `${Math.round(cur.temperature_2m)}°C`;
      if (condEl) condEl.textContent = condition.label;
      if (rangeEl && liveData.daily) {
        rangeEl.textContent = `H: ${Math.round(liveData.daily.temperature_2m_max[0])}°C  L: ${Math.round(liveData.daily.temperature_2m_min[0])}°C`;
      }
      if (sourceEl) {
        sourceEl.innerHTML = `<span style="color:#10b981;">●</span> Live Satellite & Station Feed (Open-Meteo)`;
      }

      if (humidityEl) humidityEl.textContent = `${cur.relative_humidity_2m}%`;
      if (windEl) windEl.textContent = `${Math.round(cur.wind_speed_10m)} km/h`;
      if (pressureEl) pressureEl.textContent = `${Math.round(cur.surface_pressure)} hPa`;
      if (rainfallEl) rainfallEl.textContent = `0.0 mm`;

      if (forecastContainer && liveData.daily) {
        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        let forecastHtml = "";
        for (let i = 0; i < Math.min(5, liveData.daily.time.length); i++) {
          const date = new Date(liveData.daily.time[i]);
          const dayName = i === 0 ? "Today" : days[date.getDay()];
          const fCond = this.interpretWeatherCode(liveData.daily.weather_code[i]);
          const maxT = Math.round(liveData.daily.temperature_2m_max[i]);
          const minT = Math.round(liveData.daily.temperature_2m_min[i]);
          
          forecastHtml += `
            <div class="forecast-col">
              <div class="forecast-day">${dayName}</div>
              <div class="forecast-icon">${fCond.icon}</div>
              <div class="forecast-temp">${maxT}° / ${minT}°</div>
              <div class="forecast-cond">${fCond.short}</div>
            </div>
          `;
        }
        forecastContainer.innerHTML = forecastHtml;
      }
    } else {
      // Fallback benchmark data (accurately calibrated for Alluri hill stations)
      if (tempEl) tempEl.textContent = `${station.defaultTemp}°C`;
      if (condEl) condEl.textContent = station.defaultCondition;
      if (rangeEl) rangeEl.textContent = `H: ${station.defaultMax}°C  L: ${station.defaultMin}°C`;
      if (sourceEl) {
        sourceEl.innerHTML = `<span style="color:#f59e0b;">●</span> Regional Station Benchmark Data (Offline Mode)`;
      }

      if (humidityEl) humidityEl.textContent = `${station.defaultHumidity}%`;
      if (windEl) windEl.textContent = station.defaultWind;
      if (pressureEl) pressureEl.textContent = station.defaultPressure;
      if (rainfallEl) rainfallEl.textContent = station.defaultRainfall;

      if (forecastContainer && station.forecast) {
        forecastContainer.innerHTML = station.forecast.map(f => `
          <div class="forecast-col">
            <div class="forecast-day">${f.day}</div>
            <div class="forecast-icon">${this.getIconSymbol(f.icon)}</div>
            <div class="forecast-temp">${f.temp}</div>
            <div class="forecast-cond">${f.condition}</div>
          </div>
        `).join("");
      }
    }
  },

  interpretWeatherCode(code) {
    if (code === 0) return { label: "Clear Sunny Sky", short: "Sunny", icon: "☀️" };
    if (code === 1 || code === 2) return { label: "Partly Cloudy", short: "Partly Cloud", icon: "⛅" };
    if (code === 3) return { label: "Overcast", short: "Overcast", icon: "☁️" };
    if (code === 45 || code === 48) return { label: "Mountain Fog & Mist", short: "Foggy Mist", icon: "🌫️" };
    if (code >= 51 && code <= 65) return { label: "Passing Hill Rain", short: "Showers", icon: "🌧️" };
    if (code >= 80 && code <= 82) return { label: "Ghat Rain Showers", short: "Heavy Rain", icon: "⛈️" };
    return { label: "Mild Hill Weather", short: "Pleasant", icon: "🌤️" };
  },

  getIconSymbol(iconName) {
    switch (iconName) {
      case "sun": return "☀️";
      case "cloud-sun": return "⛅";
      case "cloud-fog": return "🌫️";
      case "cloud-rain": return "🌧️";
      case "snowflake": return "❄️";
      case "wind": return "🍃";
      default: return "⛅";
    }
  }
};

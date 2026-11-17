/**
 * ALLURI WONDERS - Live Weather Dashboard Engine
 * Speedometer Gauge & Multi-metric Display matching reference screenshot
 */

const WeatherModule = {
  currentStation: "Paderu",

  init() {
    this.updateClock();
    setInterval(() => this.updateClock(), 60000);
    this.renderWeather(24, "Partly Cloudy", 26, 68, "12 km/h", "0 mm", "1013 hPa");
    this.fetchLiveTelemetry();
  },

  updateClock() {
    const timeEl = document.getElementById("weather-clock");
    if (!timeEl) return;
    const now = new Date();
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const hours = now.getHours();
    const mins = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const hr12 = hours % 12 || 12;

    timeEl.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} | ${hr12}:${mins} ${ampm}`;
  },

  async fetchLiveTelemetry() {
    try {
      // Paderu coordinates lat: 18.0827, lon: 82.6657
      const url = `https://api.open-meteo.com/v1/forecast?latitude=18.0827&longitude=82.6657&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,surface_pressure&timezone=Asia%2FKolkata`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.current) {
          const c = data.current;
          const temp = Math.round(c.temperature_2m);
          const humidity = c.relative_humidity_2m;
          const wind = `${Math.round(c.wind_speed_10m)} km/h`;
          const pressure = `${Math.round(c.surface_pressure)} hPa`;
          const cond = this.getCondition(c.weather_code);
          const feelsLike = Math.round(temp + (humidity > 70 ? 2 : 1));

          this.renderWeather(temp, cond, feelsLike, humidity, wind, "0 mm", pressure);
        }
      }
    } catch (e) {
      // Keep reference values
    }
  },

  renderWeather(temp, cond, feelsLike, humidity, wind, rain, pressure) {
    const tempEl = document.getElementById("gauge-temp-display");
    const condEl = document.getElementById("gauge-cond-display");
    const feelsEl = document.getElementById("gauge-feels-display");
    const humEl = document.getElementById("weather-humidity-val");
    const windEl = document.getElementById("weather-wind-val");
    const rainEl = document.getElementById("weather-rain-val");
    const presEl = document.getElementById("weather-pressure-val");
    const arcEl = document.getElementById("gauge-val-arc");

    if (tempEl) tempEl.textContent = `${temp}°C`;
    if (condEl) condEl.textContent = cond;
    if (feelsEl) feelsEl.textContent = `Feels like ${feelsLike}°C`;
    if (humEl) humEl.textContent = `${humidity}%`;
    if (windEl) windEl.textContent = wind;
    if (rainEl) rainEl.textContent = rain;
    if (presEl) presEl.textContent = pressure;

    // Calculate arc dashoffset based on temp (range 0 to 45 deg)
    // Perimeter of semi-circle arc with r=80 is PI * 80 ~= 251.3
    if (arcEl) {
      const clamped = Math.max(0, Math.min(45, temp));
      const pct = clamped / 45;
      const offset = 251.3 * (1 - pct);
      arcEl.style.strokeDashoffset = offset;
    }
  },

  getCondition(code) {
    if (code === 0) return "Clear Skies";
    if (code === 1 || code === 2) return "Partly Cloudy";
    if (code === 3) return "Overcast";
    if (code === 45 || code === 48) return "Mountain Mist";
    if (code >= 51 && code <= 65) return "Light Rain";
    if (code >= 80) return "Ghat Showers";
    return "Partly Cloudy";
  }
};

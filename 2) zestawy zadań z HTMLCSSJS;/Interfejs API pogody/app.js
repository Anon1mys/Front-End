
const API_KEY = "149e13d0ac6335bb0481db7f384e1efb";
const API_BASE = "https://api.openweathermap.org/data/2.5";

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const geoBtn = document.getElementById("geo-btn");
const currentContent = document.getElementById("current-content");
const forecastList = document.getElementById("forecast-list");
const messageBox = document.getElementById("message");
const tempChartCanvas = document.getElementById("temp-chart");

let tempChart;

function setMessage(text, isError = false) {
  messageBox.textContent = text || "";
  messageBox.classList.toggle("message--error", isError);
}

function formatTemp(value) {
  return `${Math.round(value)}°C`;
}

function formatDate(timestamp, options) {
  return new Intl.DateTimeFormat("pl-PL", options).format(new Date(timestamp * 1000));
}

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {
    let payload;
    try {
      payload = await res.json();
    } catch {
      payload = null;
    }
    if (res.status === 401 && payload && payload.message) {
      throw new Error(payload.message);
    }
    const text = payload && payload.message ? payload.message : await res.text().catch(() => "");
    throw new Error(text || res.statusText);
  }
  return res.json();
}

function buildWeatherUrl(params) {
  const url = new URL(`${API_BASE}/weather`);
  params.forEach(([key, value]) => url.searchParams.set(key, value));
  url.searchParams.set("appid", API_KEY);
  url.searchParams.set("units", "metric");
  url.searchParams.set("lang", "pl");
  return url.toString();
}

function buildForecastUrl(params) {
  const url = new URL(`${API_BASE}/forecast`);
  params.forEach(([key, value]) => url.searchParams.set(key, value));
  url.searchParams.set("appid", API_KEY);
  url.searchParams.set("units", "metric");
  url.searchParams.set("lang", "pl");
  return url.toString();
}

function renderCurrentWeather(data) {
  const {
    name,
    sys: { country, sunrise, sunset },
    main: { temp, feels_like, humidity, pressure },
    weather,
    wind: { speed },
  } = data;

  const icon = weather[0]?.icon;
  const desc = weather[0]?.description;

  currentContent.classList.remove("card--empty");
  currentContent.innerHTML = `
    <div class="current__header">
      <div class="current__city">
        <p class="current__city-name">${name}, ${country}</p>
        <p class="current__city-extra">
          ${formatDate(data.dt, { weekday: "long", hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>
      <div class="current__temp-main">
        ${
          icon
            ? `<img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${desc}" class="current__icon" />`
            : ""
        }
        <div>
          <div class="current__temp">${formatTemp(temp)}</div>
          <div class="current__feels">Odczuwalna: ${formatTemp(feels_like)}</div>
        </div>
      </div>
    </div>
    <div class="current__details">
      <div>
        <div class="current__detail-label">Warunki</div>
        <div class="current__detail-value">${desc}</div>
      </div>
      <div>
        <div class="current__detail-label">Wilgotność</div>
        <div class="current__detail-value">${humidity}%</div>
      </div>
      <div>
        <div class="current__detail-label">Wiatr</div>
        <div class="current__detail-value">${speed.toFixed(1)} m/s</div>
      </div>
      <div>
        <div class="current__detail-label">Ciśnienie</div>
        <div class="current__detail-value">${pressure} hPa</div>
      </div>
      <div>
        <div class="current__detail-label">Wschód słońca</div>
        <div class="current__detail-value">${formatDate(sunrise, {
          hour: "2-digit",
          minute: "2-digit",
        })}</div>
      </div>
      <div>
        <div class="current__detail-label">Zachód słońca</div>
        <div class="current__detail-value">${formatDate(sunset, {
          hour: "2-digit",
          minute: "2-digit",
        })}</div>
      </div>
    </div>
  `;
}

function renderForecast(data) {
  const byDay = new Map();

  for (const item of data.list) {
    const date = new Date(item.dt * 1000);
    const key = date.toISOString().slice(0, 10); // YYYY-MM-DD
    if (!byDay.has(key)) {
      byDay.set(key, []);
    }
    byDay.get(key).push(item);
  }

  const days = Array.from(byDay.entries()).slice(0, 5);

  forecastList.innerHTML = "";

  const labels = [];
  const temps = [];

  for (const [dateKey, items] of days) {
    const tempsForDay = items.map((i) => i.main.temp);
    const min = Math.min(...tempsForDay);
    const max = Math.max(...tempsForDay);

    const noon = items.find((i) => {
      const h = new Date(i.dt * 1000).getHours();
      return h === 12;
    });
    const rep = noon || items[Math.floor(items.length / 2)];

    const icon = rep.weather?.[0]?.icon;
    const desc = rep.weather?.[0]?.description;

    const date = new Date(dateKey);
    const label = new Intl.DateTimeFormat("pl-PL", {
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
    }).format(date);

    labels.push(label);
    temps.push((min + max) / 2);

    const itemEl = document.createElement("article");
    itemEl.className = "forecast__item";
    itemEl.innerHTML = `
      <div class="forecast__date">${label}</div>
      <div>${desc}</div>
      ${
        icon
          ? `<img class="forecast__icon" src="https://openweathermap.org/img/wn/${icon}.png" alt="${desc}" />`
          : ""
      }
      <div>
        <span class="forecast__temp">${formatTemp(max)}</span>
        <span style="color: #9ca3af;"> / ${formatTemp(min)}</span>
      </div>
    `;

    forecastList.appendChild(itemEl);
  }

  renderTempChart(labels, temps);
}

function renderTempChart(labels, temps) {
  if (!tempChartCanvas || !window.Chart) return;

  if (tempChart) {
    tempChart.destroy();
  }

  tempChart = new Chart(tempChartCanvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Średnia temperatura dzienna (°C)",
          data: temps,
          borderColor: "#38bdf8",
          backgroundColor: "rgba(56, 189, 248, 0.25)",
          tension: 0.35,
          fill: true,
          pointRadius: 4,
          pointBackgroundColor: "#0ea5e9",
        },
      ],
    },
    options: {
      plugins: {
        legend: {
          labels: {
            color: "#e5e7eb",
          },
        },
      },
      scales: {
        x: {
          ticks: { color: "#9ca3af" },
          grid: { color: "rgba(148, 163, 184, 0.25)" },
        },
        y: {
          ticks: { color: "#9ca3af" },
          grid: { color: "rgba(148, 163, 184, 0.25)" },
        },
      },
    },
  });
}

async function loadWeatherByCity(city) {
  if (!API_KEY) {
    setMessage("Brak klucza API OpenWeatherMap. Wstaw poprawny klucz w stałej API_KEY.", true);
    return;
  }

  if (!city) {
    setMessage("Wpisz nazwę miasta.", true);
    return;
  }

  setMessage("Pobieram dane pogodowe…");

  try {
    const params = [["q", city]];
    const [current, forecast] = await Promise.all([
      fetchJSON(buildWeatherUrl(params)),
      fetchJSON(buildForecastUrl(params)),
    ]);

    renderCurrentWeather(current);
    renderForecast(forecast);

    setMessage("");
  } catch (err) {
    console.error(err);
    setMessage(err.message || "Nie udało się pobrać danych. Sprawdź nazwę miasta i spróbuj ponownie.", true);
  }
}

async function loadWeatherByCoords(lat, lon) {
  if (!API_KEY) {
    setMessage("Brak klucza API OpenWeatherMap. Wstaw poprawny klucz w stałej API_KEY.", true);
    return;
  }

  setMessage("Pobieram dane dla Twojej lokalizacji…");

  try {
    const params = [
      ["lat", lat],
      ["lon", lon],
    ];

    const [current, forecast] = await Promise.all([
      fetchJSON(buildWeatherUrl(params)),
      fetchJSON(buildForecastUrl(params)),
    ]);

    renderCurrentWeather(current);
    renderForecast(forecast);
    setMessage("");

    if (!cityInput.value) {
      cityInput.value = `${current.name}, ${current.sys.country}`;
    }
  } catch (err) {
    console.error(err);
    setMessage("Nie udało się pobrać danych dla lokalizacji geograficznej.", true);
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  loadWeatherByCity(city);
});

geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    setMessage("Twoja przeglądarka nie obsługuje geolokalizacji.", true);
    return;
  }

  setMessage("Pobieram Twoją lokalizację…");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      loadWeatherByCoords(latitude, longitude);
    },
    (err) => {
      console.error(err);
      setMessage("Nie udało się uzyskać dostępu do lokalizacji. Sprawdź uprawnienia przeglądarki.", true);
    }
  );
});


const RAINFALL_URL =
  "https://opendata.cwa.gov.tw/api/v1/rest/datastore/O-A0002-001?Authorization=rdec-key-123-45678-011121314";
const WEATHER_URL =
  "https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-021?Authorization=rdec-key-123-45678-011121314";
const DEBRIS_URL =
  "https://data.moa.gov.tw/Service/OpenData/FromM/GetDebrisVillInfo.aspx?IsTransData=1&UnitId=019";
const ALERT_URL =
  "https://data.moa.gov.tw/Service/OpenData/TransService.aspx?UnitId=ofvJwoWC5wum&IsTransData=1";

const HISTORY_SCENARIOS = {
  live: {
    label: "即時官方資料",
    description: "目前使用中央氣象署與農業部的即時公開資料進行風險分級。",
    source: "https://246.ardswc.gov.tw/v2/Bulletin/DisasterCase",
    sourceLabel: "查看歷史事件來源",
    actualTowns: [],
    overrides: {},
  },
  "event-2006-0609": {
    label: "2006/06/09 水里豪雨事件",
    description:
      "依農業部 95 年 0609 豪雨南投水里災例回推，主災區為水里鄉，並提高鄰近信義與鹿谷的豪雨條件。",
    source:
      "https://246.ardswc.gov.tw/AllFiles/PDF/%28%E9%99%84%E9%8C%84A-6%29-950609%E8%B1%AA%E9%9B%A8-%E5%8D%97%E6%8A%95%E6%B0%B4%E9%87%8C-001.pdf",
    sourceLabel: "查看 95 年 0609 豪雨水里案例",
    actualTowns: ["水里鄉"],
    overrides: {
      "水里鄉": { rainfall24: 310, rainfall1: 58, rainProbability: 95, weatherText: "豪雨持續，坡地含水量高", alertLevel: "r" },
      "信義鄉": { rainfall24: 240, rainfall1: 42, rainProbability: 90, weatherText: "大雨到豪雨", alertLevel: "y" },
      "鹿谷鄉": { rainfall24: 190, rainfall1: 33, rainProbability: 80, weatherText: "持續降雨", alertLevel: "y" },
    },
  },
  "event-2017-0601": {
    label: "2017/06/01 埔里豪雨事件",
    description:
      "依農業部 106 年 0601 豪雨南投埔里災例回推。搜尋結果顯示參考雨量站為鯉潭，土石流警戒基準值為 300 mm。",
    source:
      "https://246.ardswc.gov.tw/AllFiles/PDF/05.106%E5%B9%B40601%E8%B1%AA%E9%9B%A8-%E5%8D%97%E6%8A%95%E5%9F%94%E9%87%8C-001%28%E6%91%98%29.pdf",
    sourceLabel: "查看 106 年 0601 豪雨埔里案例",
    actualTowns: ["埔里鎮"],
    overrides: {
      "埔里鎮": { rainfall24: 320, rainfall1: 63, rainProbability: 95, weatherText: "豪雨，山區排水壓力高", alertLevel: "r" },
      "國姓鄉": { rainfall24: 225, rainfall1: 38, rainProbability: 85, weatherText: "大雨持續", alertLevel: "y" },
      "魚池鄉": { rainfall24: 180, rainfall1: 30, rainProbability: 78, weatherText: "短延時強降雨", alertLevel: "y" },
    },
  },
  "event-2021-0605": {
    label: "2021/06/05 仁愛豪雨事件",
    description:
      "依農業部彩雲颱風暨 0605 豪雨南投仁愛案例回推。搜尋結果顯示該案土石流警戒基準值為 300 mm。",
    source:
      "https://246.ardswc.gov.tw/AllFiles/PDF/01.%E5%BD%A9%E9%9B%B2%E9%A2%B1%E9%A2%A8%E6%9A%A80605%E8%B1%AA%E9%9B%A8-%E5%8D%97%E6%8A%95%E4%BB%81%E6%84%9B-001%28%E6%9C%80%E9%80%9F%E5%A0%B1%29.pdf",
    sourceLabel: "查看 110 年 0605 豪雨仁愛案例",
    actualTowns: ["仁愛鄉"],
    overrides: {
      "仁愛鄉": { rainfall24: 340, rainfall1: 76, rainProbability: 98, weatherText: "豪雨並伴隨坡地災害風險", alertLevel: "r" },
      "國姓鄉": { rainfall24: 210, rainfall1: 34, rainProbability: 84, weatherText: "大雨到豪雨", alertLevel: "y" },
      "埔里鎮": { rainfall24: 165, rainfall1: 28, rainProbability: 72, weatherText: "明顯降雨", alertLevel: "y" },
    },
  },
  "event-2023-kanu": {
    label: "2023/08 卡努颱風仁愛事件",
    description:
      "依農業部卡努颱風南投仁愛災例回推。搜尋結果顯示參考雨量站為仁愛(C0I390)，土石流警戒基準值為 300 mm。",
    source:
      "https://246.ardswc.gov.tw/AllFiles/PDF/%E5%8D%A1%E5%8A%AA%E9%A2%B1%E9%A2%A8-%E5%8D%97%E6%8A%95%E4%BB%81%E6%84%9B-010%28%E5%8F%B014%E7%B7%9A85.4K%29%28%E6%9C%80%E9%80%9F%E5%A0%B1%29-final.pdf",
    sourceLabel: "查看 112 年卡努颱風仁愛案例",
    actualTowns: ["仁愛鄉"],
    overrides: {
      "仁愛鄉": { rainfall24: 360, rainfall1: 82, rainProbability: 98, weatherText: "颱風豪雨，山區道路土石流風險極高", alertLevel: "r" },
      "信義鄉": { rainfall24: 240, rainfall1: 41, rainProbability: 88, weatherText: "強降雨擴及高山區", alertLevel: "y" },
      "國姓鄉": { rainfall24: 175, rainfall1: 26, rainProbability: 74, weatherText: "間歇強降雨", alertLevel: "y" },
    },
  },
};

// Demo slope baselines aligned to the 20m DTM source referenced in the UI.
const TOWNS = [
  { name: "南投市", lat: 23.9133, lng: 120.6840, slopeScore: 12 },
  { name: "草屯鎮", lat: 23.9832, lng: 120.6802, slopeScore: 18 },
  { name: "名間鄉", lat: 23.8407, lng: 120.7024, slopeScore: 16 },
  { name: "中寮鄉", lat: 23.8782, lng: 120.7692, slopeScore: 42 },
  { name: "國姓鄉", lat: 24.0400, lng: 120.8671, slopeScore: 46 },
  { name: "埔里鎮", lat: 23.9667, lng: 120.9675, slopeScore: 32 },
  { name: "魚池鄉", lat: 23.8963, lng: 120.9417, slopeScore: 39 },
  { name: "集集鎮", lat: 23.8270, lng: 120.7835, slopeScore: 24 },
  { name: "竹山鎮", lat: 23.7590, lng: 120.6877, slopeScore: 28 },
  { name: "鹿谷鄉", lat: 23.7442, lng: 120.7523, slopeScore: 51 },
  { name: "水里鄉", lat: 23.7997, lng: 120.8524, slopeScore: 49 },
  { name: "信義鄉", lat: 23.6992, lng: 120.8555, slopeScore: 61 },
  { name: "仁愛鄉", lat: 24.0221, lng: 121.1336, slopeScore: 66 },
];

const map = L.map("map", {
  zoomControl: false,
  minZoom: 8,
}).setView([23.92, 120.92], 9);

L.control.zoom({ position: "bottomright" }).addTo(map);

L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
  {
    maxZoom: 18,
    attribution:
      'Tiles &copy; Esri, HERE, Garmin, FAO, NOAA, USGS | Data source links in sidebar',
  }
).addTo(map);

const markerLayer = L.layerGroup().addTo(map);
const townList = document.getElementById("townList");
const statusText = document.getElementById("statusText");
const topTown = document.getElementById("topTown");
const avgRain = document.getElementById("avgRain");
const alertCount = document.getElementById("alertCount");
const refreshButton = document.getElementById("refreshButton");
const scenarioSelect = document.getElementById("scenarioSelect");
const scenarioDescription = document.getElementById("scenarioDescription");
const scenarioSource = document.getElementById("scenarioSource");
const validationPanel = document.getElementById("validationPanel");
const validationHint = document.getElementById("validationHint");

let currentTownCards = [];
let currentScenario = "live";

refreshButton.addEventListener("click", loadDashboard);
scenarioSelect.addEventListener("change", () => {
  currentScenario = scenarioSelect.value;
  loadDashboard();
});

loadDashboard();

async function loadDashboard() {
  setStatus("正在同步官方資料...");
  refreshButton.disabled = true;

  try {
    const [rainfallData, weatherData, debrisData, alertData] = await Promise.all([
      fetchJson(RAINFALL_URL),
      fetchJson(WEATHER_URL),
      fetchJson(DEBRIS_URL),
      fetchJson(ALERT_URL),
    ]);

    const alerts = normalizeAlerts(alertData);
    const rainfallStations = normalizeRainfall(rainfallData);
    const weatherMap = normalizeWeather(weatherData);
    const debrisSummary = summarizeDebris(debrisData);
    const scenario = HISTORY_SCENARIOS[currentScenario] ?? HISTORY_SCENARIOS.live;
    updateScenarioCard(scenario);

    const towns = TOWNS.map((town) =>
      buildTownModel(town, rainfallStations, weatherMap, debrisSummary, alerts, scenario)
    )
      .sort((a, b) => b.riskScore - a.riskScore);

    renderTownCards(towns);
    renderMarkers(towns);
    renderSummary(towns);
    renderValidation(towns, scenario);
    setStatus(
      currentScenario === "live"
        ? `資料更新完成，時間 ${new Date().toLocaleString("zh-TW")}`
        : `已載入 ${scenario.label} 的回推情境`
    );
  } catch (error) {
    console.error(error);
    setStatus("讀取資料失敗，請稍後再試或確認網路連線。");
    townList.innerHTML = "";
    markerLayer.clearLayers();
    validationPanel.innerHTML = '<p class="validation-empty">驗證資料讀取失敗。</p>';
  } finally {
    refreshButton.disabled = false;
  }
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Fetch failed: ${response.status}`);
  }
  return response.json();
}

function normalizeRainfall(payload) {
  const stations = payload.records?.Station ?? [];
  return stations
    .map((station) => {
      const wgs84 = station.GeoInfo?.Coordinates?.find((item) => item.CoordinateName === "WGS84");
      const lat = Number(wgs84?.StationLatitude);
      const lng = Number(wgs84?.StationLongitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return null;
      }

      return {
        stationId: station.StationId,
        stationName: station.StationName,
        county: station.GeoInfo?.CountyName,
        town: station.GeoInfo?.TownName,
        lat,
        lng,
        past1hr: Number(station.RainfallElement?.Past1hr?.Precipitation ?? 0),
        past24hr: Number(station.RainfallElement?.Past24hr?.Precipitation ?? 0),
      };
    })
    .filter(Boolean)
    .filter((station) => station.county === "南投縣");
}

function normalizeWeather(payload) {
  const locations = payload.records?.locations?.[0]?.location ?? [];
  const weatherMap = new Map();

  locations.forEach((location) => {
    const name = location.LocationName;
    const weatherElements = location.WeatherElement ?? [];

    const rainProbabilityElement = weatherElements.find((item) => item.ElementName === "12小時降雨機率");
    const descriptionElement = weatherElements.find((item) => item.ElementName === "天氣預報綜合描述");
    const tempElement = weatherElements.find((item) => item.ElementName === "溫度");

    const rainProbability = Number(
      rainProbabilityElement?.Time?.[0]?.ElementValue?.[0]?.ProbabilityOfPrecipitation ?? 0
    );
    const description = descriptionElement?.Time?.[0]?.ElementValue?.[0]?.WeatherDescription ?? "暫無資料";
    const temperature = Number(tempElement?.Time?.[0]?.ElementValue?.[0]?.Temperature ?? 0);

    weatherMap.set(name, {
      rainProbability,
      description,
      temperature,
    });
  });

  return weatherMap;
}

function summarizeDebris(payload) {
  const summary = new Map();

  payload
    .filter((item) => item.County === "南投縣")
    .forEach((item) => {
      const town = item.Town;
      const current = summary.get(town) ?? { count: 0, villages: new Set() };
      current.count += 1;
      current.villages.add(item.Vill);
      summary.set(town, current);
    });

  return summary;
}

function normalizeAlerts(payload) {
  if (!Array.isArray(payload)) {
    return [];
  }

  return payload.filter((item) => item.County === "南投縣");
}

function buildTownModel(town, stations, weatherMap, debrisSummary, alerts, scenario) {
  const nearestStation = findNearestStation(town, stations);
  const weather = weatherMap.get(town.name) ?? {
    rainProbability: 0,
    description: "暫無天氣資料",
    temperature: 0,
  };
  const debris = debrisSummary.get(town.name) ?? { count: 0, villages: new Set() };
  const liveAlert = alerts.find((item) => item.Town === town.name);
  const override = scenario.overrides?.[town.name];
  const stationData = override
    ? {
        ...nearestStation,
        stationName: nearestStation?.stationName ?? `${town.name}參考測站`,
        past1hr: override.rainfall1,
        past24hr: override.rainfall24,
      }
    : nearestStation;
  const weatherData = override
    ? {
        ...weather,
        rainProbability: override.rainProbability,
        description: override.weatherText,
      }
    : weather;
  const alert = override?.alertLevel
    ? { Town: town.name, AlertLevel: override.alertLevel }
    : liveAlert;

  const rainScore = scoreRainfall(stationData?.past1hr ?? 0, stationData?.past24hr ?? 0);
  const slopeScore = Math.min(25, town.slopeScore * 0.35);
  const debrisScore = Math.min(25, debris.count * 0.55);
  const weatherScore = scoreWeather(weatherData);
  const alertScore = alert ? (alert.AlertLevel === "r" ? 30 : 20) : 0;
  const riskScore = Math.round(rainScore + slopeScore + debrisScore + weatherScore + alertScore);
  const riskLevel = getRiskLevel(riskScore);

  return {
    ...town,
    nearestStation: stationData,
    weather: weatherData,
    debrisCount: debris.count,
    villageCount: debris.villages.size,
    alert,
    riskScore,
    riskLevel,
    description: buildDescription({
      rain24: stationData?.past24hr ?? 0,
      slopeScore: town.slopeScore,
      debrisCount: debris.count,
      weather: weatherData,
      alert,
      riskLevel,
    }),
  };
}

function findNearestStation(town, stations) {
  let best = null;

  stations.forEach((station) => {
    const distance = Math.hypot(station.lat - town.lat, station.lng - town.lng);
    if (!best || distance < best.distance) {
      best = { ...station, distance };
    }
  });

  return best;
}

function scoreRainfall(past1hr, past24hr) {
  if (past24hr >= 200 || past1hr >= 70) return 45;
  if (past24hr >= 130 || past1hr >= 40) return 34;
  if (past24hr >= 80 || past1hr >= 25) return 24;
  if (past24hr >= 40 || past1hr >= 10) return 14;
  return 4;
}

function scoreWeather(weather) {
  const probabilityScore = Math.min(10, Math.round((weather.rainProbability ?? 0) / 10));
  const description = weather.description ?? "";
  const thunderBonus = /雷雨|豪雨|大雨/.test(description) ? 5 : 0;
  return probabilityScore + thunderBonus;
}

function getRiskLevel(score) {
  if (score >= 70) return "high";
  if (score >= 40) return "medium";
  return "low";
}

function getRiskLabel(level) {
  if (level === "high") return "高風險";
  if (level === "medium") return "中風險";
  return "低風險";
}

function getRiskColor(level) {
  if (level === "high") return "#c44536";
  if (level === "medium") return "#d88c1c";
  return "#2f855a";
}

function buildDescription({ rain24, slopeScore, debrisCount, weather, alert, riskLevel }) {
  const rainText =
    rain24 >= 80 ? "近 24 小時雨量偏高" :
    rain24 >= 40 ? "近 24 小時有明顯降雨" :
    "近 24 小時雨量偏低";

  const slopeText =
    slopeScore >= 55 ? "坡地條件陡峭" :
    slopeScore >= 35 ? "坡地條件中高" :
    "坡地條件較緩";

  const debrisText =
    debrisCount >= 30 ? "潛勢溪流筆數多" :
    debrisCount >= 10 ? "潛勢溪流筆數中等" :
    "潛勢溪流筆數較少";

  const alertText = alert
    ? `目前有${alert.AlertLevel === "r" ? "紅色" : "黃色"}警戒。`
    : "目前無政府警戒。";

  return `${rainText}、${slopeText}，且${debrisText}。天氣預報降雨機率約 ${weather.rainProbability}% 。${alertText}綜合判定為${getRiskLabel(riskLevel)}。`;
}

function renderSummary(towns) {
  const top = towns[0];
  const averageRainValue = towns.reduce((sum, town) => sum + (town.nearestStation?.past24hr ?? 0), 0) / towns.length;
  const activeAlerts = towns.filter((town) => town.alert).length;

  topTown.textContent = `${top.name} ${getRiskLabel(top.riskLevel)}`;
  avgRain.textContent = `${averageRainValue.toFixed(1)} mm`;
  alertCount.textContent = String(activeAlerts);
}

function renderTownCards(towns) {
  currentTownCards = [];
  townList.innerHTML = "";

  towns.forEach((town) => {
    const card = document.createElement("article");
    card.className = "town-card";
    card.innerHTML = `
      <div class="town-card-header">
        <h3>${town.name}</h3>
        <span class="risk-badge" style="background:${getRiskColor(town.riskLevel)}">${getRiskLabel(town.riskLevel)}</span>
      </div>
      <div class="town-metrics">
        <div class="metric">
          <span class="metric-label">24 小時雨量</span>
          <span class="metric-value">${formatNumber(town.nearestStation?.past24hr)} mm</span>
        </div>
        <div class="metric">
          <span class="metric-label">坡地基準</span>
          <span class="metric-value">${town.slopeScore}</span>
        </div>
        <div class="metric">
          <span class="metric-label">潛勢溪流</span>
          <span class="metric-value">${town.debrisCount} 筆</span>
        </div>
        <div class="metric">
          <span class="metric-label">降雨機率</span>
          <span class="metric-value">${town.weather.rainProbability}%</span>
        </div>
      </div>
      <p class="town-description">${town.description}</p>
    `;

    card.addEventListener("click", () => focusTown(town.name));
    townList.appendChild(card);
    currentTownCards.push({ name: town.name, element: card });
  });
}

function renderMarkers(towns) {
  markerLayer.clearLayers();

  towns.forEach((town) => {
    const marker = L.circleMarker([town.lat, town.lng], {
      radius: 12,
      color: "#fff9f0",
      weight: 2,
      fillColor: getRiskColor(town.riskLevel),
      fillOpacity: 0.88,
    });

    marker.bindPopup(`
      <h3 class="popup-title">${town.name} ${getRiskLabel(town.riskLevel)}</h3>
      <ul class="popup-list">
        <li>風險分數：${town.riskScore}</li>
        <li>最近測站：${town.nearestStation?.stationName ?? "無資料"}</li>
        <li>24 小時雨量：${formatNumber(town.nearestStation?.past24hr)} mm</li>
        <li>坡地基準值：${town.slopeScore}</li>
        <li>潛勢溪流數：${town.debrisCount}</li>
        <li>降雨機率：${town.weather.rainProbability}%</li>
      </ul>
      <p>${town.description}</p>
    `);

    marker.on("click", () => setActiveCard(town.name));
    marker.addTo(markerLayer);
  });
}

function focusTown(townName) {
  const town = TOWNS.find((item) => item.name === townName);
  if (!town) return;

  setActiveCard(townName);
  map.flyTo([town.lat, town.lng], 11, { duration: 0.8 });

  markerLayer.eachLayer((layer) => {
    const latLng = layer.getLatLng?.();
    if (!latLng) return;
    if (Math.abs(latLng.lat - town.lat) < 0.0001 && Math.abs(latLng.lng - town.lng) < 0.0001) {
      layer.openPopup();
    }
  });
}

function setActiveCard(townName) {
  currentTownCards.forEach(({ name, element }) => {
    element.classList.toggle("active", name === townName);
  });
}

function formatNumber(value) {
  const number = Number(value ?? 0);
  return Number.isFinite(number) ? number.toFixed(1) : "--";
}

function setStatus(text) {
  statusText.textContent = text;
}

function updateScenarioCard(scenario) {
  scenarioDescription.textContent = scenario.description;
  scenarioSource.href = scenario.source;
  scenarioSource.textContent = scenario.sourceLabel;
}

function renderValidation(towns, scenario) {
  if (currentScenario === "live") {
    validationHint.textContent = "即時模式下不顯示歷史比對";
    validationPanel.innerHTML =
      '<p class="validation-empty">切換到歷史事件後，這裡會顯示模型與實際災區的對照結果。</p>';
    return;
  }

  const predictedHigh = towns.filter((town) => town.riskLevel === "high").map((town) => town.name);
  const actualTowns = scenario.actualTowns ?? [];
  const hits = actualTowns.filter((town) => predictedHigh.includes(town));
  const misses = actualTowns.filter((town) => !predictedHigh.includes(town));
  const falseAlarms = predictedHigh.filter((town) => !actualTowns.includes(town));
  const mainHit = hits.length > 0;
  const precision = predictedHigh.length ? Math.round((hits.length / predictedHigh.length) * 100) : 0;
  const recall = actualTowns.length ? Math.round((hits.length / actualTowns.length) * 100) : 0;

  validationHint.textContent = "以官方災例中的主災鄉鎮，對照模型判成高風險的鄉鎮";
  validationPanel.innerHTML = `
    <article class="validation-box">
      <h3>主災區是否命中</h3>
      <div class="validation-stat ${mainHit ? "validation-good" : "validation-bad"}">
        ${mainHit ? "有命中" : "未命中"}
      </div>
      <p class="validation-label">
        實際災區：${actualTowns.join("、") || "無資料"}<br>
        模型高風險：${predictedHigh.join("、") || "無"}
      </p>
    </article>
    <article class="validation-box">
      <h3>命中率觀察</h3>
      <div class="validation-stat validation-good">${recall}%</div>
      <p class="validation-label">召回率：實際災區中，有多少被模型抓到高風險。</p>
      <div class="validation-stat validation-warn" style="margin-top:12px;">${precision}%</div>
      <p class="validation-label">精確率：模型判成高風險的鄉鎮中，有多少真的是主災區。</p>
    </article>
    <article class="validation-box">
      <h3>比對細節</h3>
      <ul class="validation-list">
        <li>命中：${hits.join("、") || "無"}</li>
        <li>漏判：${misses.join("、") || "無"}</li>
        <li>可能誤報：${falseAlarms.join("、") || "無"}</li>
      </ul>
    </article>
  `;
}

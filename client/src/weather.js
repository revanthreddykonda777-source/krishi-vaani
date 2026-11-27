// "Can I spray today?" — free forecast from Open-Meteo (no API key needed).
// Rules of thumb for spraying:
//   • rain likely in the next 6 hours → don't spray (it washes off)
//   • wind above 15 km/h → don't spray (it drifts)
//   • very hot (35 °C+) → avoid midday spraying
// Location: the phone's location if the farmer allows it; otherwise Guntur.

const DEFAULT_PLACE = { latitude: 16.3067, longitude: 80.4365, isDefault: true }; // Guntur, AP
const RAIN_CHANCE = 50; // %
const RAIN_MM = 0.5;
const WIND_KMH = 15;
const HOT_C = 35;

function getPlace() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(DEFAULT_PLACE);
    navigator.geolocation.getCurrentPosition(
      // Rounded to ~1 km: enough for a weather forecast, no more precise than needed.
      (pos) =>
        resolve({
          latitude: Math.round(pos.coords.latitude * 100) / 100,
          longitude: Math.round(pos.coords.longitude * 100) / 100,
          isDefault: false,
        }),
      () => resolve(DEFAULT_PLACE),
      { timeout: 8000, maximumAge: 30 * 60 * 1000 },
    );
  });
}

/** Pure decision from forecast numbers (also used by tests). */
export function sprayAdvice({ rainChance = [], rainMm = [], windKmh = [], tempC = null }) {
  const next6 = (arr) => arr.slice(0, 6).filter((v) => typeof v === 'number');
  const rainSoon = next6(rainChance).some((p) => p >= RAIN_CHANCE) || next6(rainMm).some((mm) => mm >= RAIN_MM);
  const wind = Math.round(Math.max(0, ...windKmh.slice(0, 3).filter((v) => typeof v === 'number')));
  const verdict = rainSoon ? 'rain' : wind > WIND_KMH ? 'wind' : 'ok';
  return { verdict, wind, hot: typeof tempC === 'number' && tempC >= HOT_C };
}

export async function checkSprayWeather() {
  const place = await getPlace();
  const url =
    'https://api.open-meteo.com/v1/forecast' +
    `?latitude=${place.latitude}&longitude=${place.longitude}` +
    '&hourly=precipitation_probability,precipitation,wind_speed_10m' +
    '&current=temperature_2m&forecast_hours=12&timezone=auto';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`weather ${res.status}`);
    const data = await res.json();
    const h = data.hourly || {};
    return {
      ...sprayAdvice({
        rainChance: h.precipitation_probability || [],
        rainMm: h.precipitation || [],
        windKmh: h.wind_speed_10m || [],
        tempC: data.current?.temperature_2m,
      }),
      isDefaultPlace: place.isDefault,
    };
  } finally {
    clearTimeout(timer);
  }
}

// Open-Meteo: free API, koi API key nahi chahiye
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const AIR_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality'
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'

// 1) City ka naam likho -> latitude/longitude wali list wapas aati hai
export async function searchCities(query) {
  const res = await fetch(
    `${GEO_URL}?name=${encodeURIComponent(query)}&count=8&language=en&format=json`
  )
  if (!res.ok) throw new Error('City search failed')
  const data = await res.json()
  return (data.results || []).map((r) => ({
    name: r.name,
    admin1: r.admin1 || '',
    country: r.country || '',
    latitude: r.latitude,
    longitude: r.longitude,
  }))
}

// 2) Mausam: abhi ka, ghante ke hisab se (hourly) aur 7 din ka forecast
export async function getWeather(latitude, longitude) {
  const url =
    `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day` +
    `&hourly=temperature_2m,weather_code,is_day` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
    `&timezone=auto&forecast_days=7`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Weather request failed')
  return res.json()
}

// 3) Hawa ki quality (US AQI, PM2.5, PM10)
export async function getAirQuality(latitude, longitude) {
  const url =
    `${AIR_URL}?latitude=${latitude}&longitude=${longitude}` +
    `&current=us_aqi,pm2_5,pm10&timezone=auto`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Air quality request failed')
  const data = await res.json()
  return data.current
}

// WMO weather code -> text
export function describeWeather(code) {
  const map = {
    0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
    45: 'Fog', 48: 'Rime fog',
    51: 'Light drizzle', 53: 'Drizzle', 55: 'Dense drizzle', 56: 'Freezing drizzle', 57: 'Freezing drizzle',
    61: 'Light rain', 63: 'Rain', 65: 'Heavy rain', 66: 'Freezing rain', 67: 'Freezing rain',
    71: 'Light snow', 73: 'Snow', 75: 'Heavy snow', 77: 'Snow grains',
    80: 'Rain showers', 81: 'Rain showers', 82: 'Violent rain showers',
    85: 'Snow showers', 86: 'Snow showers',
    95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Thunderstorm with hail',
  }
  return map[code] || 'Unknown'
}

// WMO weather code -> Ionicons icon name
export function weatherIcon(code, isDay = 1) {
  if (code === 0 || code === 1) return isDay ? 'sunny' : 'moon'
  if (code === 2) return isDay ? 'partly-sunny' : 'cloudy-night'
  if (code === 3 || code === 45 || code === 48) return 'cloudy'
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rainy'
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow'
  if (code >= 95) return 'thunderstorm'
  return 'cloud'
}

// Mausam ke hisab se header ka gradient
export function weatherGradient(code, isDay = 1) {
  if (!isDay) return ['#312e81', '#1e1b4b', '#0f172a']
  if (code >= 95) return ['#64748b', '#475569', '#1e293b']
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return ['#94a3b8', '#64748b', '#334155']
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ['#7dd3fc', '#60a5fa', '#3b82f6']
  if (code === 3 || code === 45 || code === 48) return ['#a8b5c7', '#7c8aa0', '#556075']
  return ['#38bdf8', '#2563eb', '#1d4ed8']
}

// US AQI levels
export const AQI_LEVELS = [
  { max: 50, label: 'Good', color: '#16a34a', advice: 'Air quality is good. Enjoy outdoor activities.' },
  { max: 100, label: 'Moderate', color: '#ca8a04', advice: 'Acceptable air. Very sensitive people should limit long outdoor exertion.' },
  { max: 150, label: 'Unhealthy for sensitive groups', color: '#ea580c', advice: 'Children, elderly and people with asthma should reduce outdoor activity.' },
  { max: 200, label: 'Unhealthy', color: '#dc2626', advice: 'Everyone should reduce outdoor exertion. Consider wearing a mask.' },
  { max: 300, label: 'Very unhealthy', color: '#9333ea', advice: 'Avoid outdoor activity. Wear an N95 mask if you must go out.' },
  { max: Infinity, label: 'Hazardous', color: '#7f1d1d', advice: 'Stay indoors with windows closed. Use an air purifier if you have one.' },
]

export function getAqiLevel(aqi) {
  return AQI_LEVELS.find((l) => aqi <= l.max)
}
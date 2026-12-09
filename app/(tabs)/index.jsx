import { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, Alert, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useApp } from '../../context/AppContext'
import GradientHeader from '../../components/GradientHeader'
import AqiCard from '../../components/AqiCard'
import DayRow from '../../components/DayRow'
import Button from '../../components/Button'
import useTheme from '../../hooks/useTheme'
import { Colors, shadow } from '../../constants/Colors'
import { describeWeather, getAirQuality, getAqiLevel, getWeather, weatherGradient, weatherIcon } from '../../lib/weather'
import { formatTemp } from '../../lib/helpers'

export default function Weather() {
  const theme = useTheme()
  const { city, settings, isFavorite, addFavorite, removeFavorite } = useApp()
  const [weather, setWeather] = useState(null)
  const [air, setAir] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setError(null)
    try {
      // Dono API calls ek sath chalti hain
      const [w, a] = await Promise.all([
        getWeather(city.latitude, city.longitude),
        getAirQuality(city.latitude, city.longitude).catch(() => null),
      ])
      setWeather(w)
      setAir(a)
    } catch (e) {
      setError('Could not load the weather. Check your internet and try again.')
    }
    setLoading(false)
    setRefreshing(false)
  }, [city])

  useEffect(() => {
    setLoading(true)
    load()
  }, [load])

  const toggleFavorite = async () => {
    const err = isFavorite(city) ? await removeFavorite(city) : await addFavorite(city)
    if (err) Alert.alert('Error', err.message)
  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.background }}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ color: theme.text, marginTop: 12 }}>Loading {city.name}...</Text>
      </View>
    )
  }

  if (error || !weather) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 30, backgroundColor: theme.background }}>
        <Ionicons name="cloud-offline-outline" size={64} color={Colors.primary} style={{ alignSelf: 'center' }} />
        <Text style={{ color: theme.text, textAlign: 'center', marginVertical: 14 }}>{error}</Text>
        <Button title="Try again" icon="refresh" onPress={() => { setLoading(true); load() }} />
      </View>
    )
  }

  const unit = settings.unit
  const cur = weather.current
  const daily = weather.daily
  const gradient = weatherGradient(cur.weather_code, cur.is_day)
  const smogAlert = air && air.us_aqi >= settings.aqi_threshold

  // Aane wale 12 ghante
  const nowHour = cur.time.slice(0, 13) + ':00'
  let start = weather.hourly.time.findIndex((t) => t >= nowHour)
  if (start < 0) start = 0
  const hours = weather.hourly.time.slice(start, start + 12).map((t, i) => ({
    time: t.slice(11, 16),
    temp: weather.hourly.temperature_2m[start + i],
    code: weather.hourly.weather_code[start + i],
    isDay: weather.hourly.is_day[start + i],
  }))

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load() }} />
      }
    >
      <GradientHeader colors={gradient}>
        <View style={styles.topRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.city}>{city.name}</Text>
            <Text style={styles.region}>{[city.admin1, city.country].filter(Boolean).join(', ')}</Text>
          </View>
          <Pressable onPress={toggleFavorite} hitSlop={12}>
            <Ionicons name={isFavorite(city) ? 'heart' : 'heart-outline'} size={28} color="#fff" />
          </Pressable>
        </View>

        <View style={styles.center}>
          <Ionicons name={weatherIcon(cur.weather_code, cur.is_day)} size={84} color="#fff" />
          <Text style={styles.temp}>{formatTemp(cur.temperature_2m, unit)}</Text>
          <Text style={styles.desc}>{describeWeather(cur.weather_code)}</Text>
          <Text style={styles.range}>
            H: {formatTemp(daily.temperature_2m_max[0], unit)}  L: {formatTemp(daily.temperature_2m_min[0], unit)}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Ionicons name="thermometer-outline" size={18} color="#fff" />
            <Text style={styles.statNum}>{formatTemp(cur.apparent_temperature, unit)}</Text>
            <Text style={styles.statLabel}>Feels like</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="water-outline" size={18} color="#fff" />
            <Text style={styles.statNum}>{Math.round(cur.relative_humidity_2m)}%</Text>
            <Text style={styles.statLabel}>Humidity</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="flag-outline" size={18} color="#fff" />
            <Text style={styles.statNum}>{Math.round(cur.wind_speed_10m)}</Text>
            <Text style={styles.statLabel}>Wind km/h</Text>
          </View>
        </View>
      </GradientHeader>

      <View style={{ padding: 16, paddingBottom: 30 }}>
        {smogAlert && (
          <View style={styles.alert}>
            <Ionicons name="warning" size={26} color="#fff" style={{ marginRight: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.alertTitle}>Smog alert: {getAqiLevel(air.us_aqi).label}</Text>
              <Text style={styles.alertText}>
                AQI {Math.round(air.us_aqi)} is above your limit of {settings.aqi_threshold}. Wear a mask and limit outdoor activity.
              </Text>
            </View>
          </View>
        )}

        <AqiCard air={air} />

        <View style={[styles.card, shadow, { backgroundColor: theme.uiBackground }]}>
          <Text style={[styles.cardTitle, { color: theme.title }]}>Next 12 hours</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {hours.map((h) => (
              <View key={h.time} style={styles.hour}>
                <Text style={{ color: theme.text, fontSize: 12 }}>{h.time}</Text>
                <Ionicons name={weatherIcon(h.code, h.isDay)} size={26} color={Colors.primary} style={{ marginVertical: 6 }} />
                <Text style={{ color: theme.title, fontWeight: '800' }}>{formatTemp(h.temp, unit)}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.card, shadow, { backgroundColor: theme.uiBackground }]}>
          <Text style={[styles.cardTitle, { color: theme.title }]}>7-day forecast</Text>
          {daily.time.map((date, i) => (
            <DayRow
              key={date}
              date={date}
              index={i}
              code={daily.weather_code[i]}
              min={daily.temperature_2m_min[i]}
              max={daily.temperature_2m_max[i]}
              rain={daily.precipitation_probability_max[i]}
              unit={unit}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center' },
  city: { color: '#fff', fontSize: 26, fontWeight: '800' },
  region: { color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  center: { alignItems: 'center', marginTop: 10 },
  temp: { color: '#fff', fontSize: 72, fontWeight: '800', marginTop: 4 },
  desc: { color: '#fff', fontSize: 18, fontWeight: '600' },
  range: { color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  statsRow: { flexDirection: 'row', marginTop: 20 },
  stat: {
    flex: 1, backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 16,
    paddingVertical: 10, alignItems: 'center', marginHorizontal: 4,
  },
  statNum: { color: '#fff', fontSize: 18, fontWeight: '800', marginTop: 2 },
  statLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 11 },
  alert: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.danger, borderRadius: 18, padding: 14, marginBottom: 14 },
  alertTitle: { color: '#fff', fontWeight: '800', fontSize: 15 },
  alertText: { color: 'rgba(255,255,255,0.92)', marginTop: 2, fontSize: 13 },
  card: { borderRadius: 20, padding: 16, marginBottom: 14 },
  cardTitle: { fontSize: 16, fontWeight: '800', marginBottom: 10 },
  hour: { alignItems: 'center', marginRight: 22 },
})
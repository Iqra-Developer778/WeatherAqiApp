import { useEffect, useState } from 'react'
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { useApp } from '../../context/AppContext'
import GradientHeader from '../../components/GradientHeader'
import EmptyState from '../../components/EmptyState'
import useTheme from '../../hooks/useTheme'
import { Colors, shadow } from '../../constants/Colors'
import { describeWeather, getAirQuality, getAqiLevel, getWeather, weatherIcon } from '../../lib/weather'
import { formatTemp } from '../../lib/helpers'

// Har favorite city ka chhota card: apna weather khud fetch karta hai
function SavedCard({ item, unit, onOpen, onDelete }) {
  const theme = useTheme()
  const [data, setData] = useState(null)

  useEffect(() => {
    let alive = true
    Promise.all([
      getWeather(item.latitude, item.longitude),
      getAirQuality(item.latitude, item.longitude).catch(() => null),
    ])
      .then(([w, a]) => alive && setData({ w, a }))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [item.latitude, item.longitude])

  const cur = data?.w?.current
  const level = data?.a?.us_aqi != null ? getAqiLevel(data.a.us_aqi) : null

  return (
    <Pressable onPress={onOpen} style={[styles.card, shadow, { backgroundColor: theme.uiBackground }]}>
      <View style={[styles.iconBox, { backgroundColor: theme.soft }]}>
        <Ionicons name={cur ? weatherIcon(cur.weather_code, cur.is_day) : 'cloud-outline'} size={30} color={Colors.primary} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={[styles.name, { color: theme.title }]} numberOfLines={1}>{item.name}</Text>
        <Text style={{ color: theme.text }} numberOfLines={1}>
          {cur ? describeWeather(cur.weather_code) : 'Loading...'}
        </Text>
        {level && (
          <View style={[styles.pill, { backgroundColor: level.color }]}>
            <Text style={styles.pillText}>AQI {Math.round(data.a.us_aqi)}</Text>
          </View>
        )}
      </View>

      <Text style={[styles.temp, { color: theme.title }]}>{cur ? formatTemp(cur.temperature_2m, unit) : '--'}</Text>

      <Pressable onPress={onDelete} hitSlop={12} style={{ marginLeft: 12 }}>
        <Ionicons name="trash-outline" size={22} color={Colors.danger} />
      </Pressable>
    </Pressable>
  )
}

export default function Saved() {
  const theme = useTheme()
  const { favorites, settings, setCity, removeFavorite } = useApp()

  const openCity = async (item) => {
    await setCity(item)
    router.navigate('/')
  }

  const confirmDelete = (item) => {
    Alert.alert('Remove city', `Remove ${item.name} from saved cities?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          const err = await removeFavorite(item)
          if (err) Alert.alert('Error', err.message)
        },
      },
    ])
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <GradientHeader>
        <Text style={styles.headerTitle}>Saved cities</Text>
        <Text style={styles.headerSub}>{favorites.length} {favorites.length === 1 ? 'city' : 'cities'} saved</Text>
      </GradientHeader>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <SavedCard
            item={item}
            unit={settings.unit}
            onOpen={() => openCity(item)}
            onDelete={() => confirmDelete(item)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title="No saved cities yet"
            subtitle="Tap the heart on any city to save it here."
          />
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  headerTitle: { color: '#fff', fontSize: 26, fontWeight: '800' },
  headerSub: { color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  card: { flexDirection: 'row', alignItems: 'center', borderRadius: 20, padding: 14, marginBottom: 12 },
  iconBox: { width: 54, height: 54, borderRadius: 27, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  name: { fontSize: 17, fontWeight: '800' },
  temp: { fontSize: 24, fontWeight: '800' },
  pill: { alignSelf: 'flex-start', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2, marginTop: 4 },
  pillText: { color: '#fff', fontSize: 11, fontWeight: '800' },
})
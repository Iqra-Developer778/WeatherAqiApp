import { StyleSheet, Text, View } from 'react-native'
import useTheme from '../hooks/useTheme'
import { shadow } from '../constants/Colors'
import { getAqiLevel } from '../lib/weather'

export default function AqiCard({ air }) {
  const theme = useTheme()

  if (!air || air.us_aqi === null || air.us_aqi === undefined) {
    return (
      <View style={[styles.card, shadow, { backgroundColor: theme.uiBackground }]}>
        <Text style={{ color: theme.text }}>Air quality data is not available for this city.</Text>
      </View>
    )
  }

  const level = getAqiLevel(air.us_aqi)

  return (
    <View style={[styles.card, shadow, { backgroundColor: theme.uiBackground }]}>
      <Text style={[styles.heading, { color: theme.title }]}>Air quality</Text>

      <View style={styles.row}>
        <View style={[styles.circle, { backgroundColor: level.color }]}>
          <Text style={styles.aqi}>{Math.round(air.us_aqi)}</Text>
          <Text style={styles.aqiLabel}>AQI</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.level, { color: level.color }]}>{level.label}</Text>
          <Text style={{ color: theme.text, marginTop: 4 }}>{level.advice}</Text>
        </View>
      </View>

      <View style={[styles.pmRow, { borderTopColor: theme.border }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.pmValue, { color: theme.title }]}>{Math.round(air.pm2_5)}</Text>
          <Text style={{ color: theme.text, fontSize: 12 }}>PM2.5 (µg/m³)</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.pmValue, { color: theme.title }]}>{Math.round(air.pm10)}</Text>
          <Text style={{ color: theme.text, fontSize: 12 }}>PM10 (µg/m³)</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, padding: 16, marginBottom: 14 },
  heading: { fontSize: 16, fontWeight: '800', marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center' },
  circle: { width: 76, height: 76, borderRadius: 38, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  aqi: { color: '#fff', fontSize: 26, fontWeight: '800', marginBottom: -2 },
  aqiLabel: { color: 'rgba(255,255,255,0.9)', fontSize: 11, fontWeight: '700' },
  level: { fontSize: 16, fontWeight: '800' },
  pmRow: { flexDirection: 'row', marginTop: 14, paddingTop: 12, borderTopWidth: 1 },
  pmValue: { fontSize: 20, fontWeight: '800' },
})
import { StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import useTheme from '../hooks/useTheme'
import { Colors } from '../constants/Colors'
import { weatherIcon } from '../lib/weather'
import { dayName, formatTemp } from '../lib/helpers'

export default function DayRow({ date, index, code, min, max, rain, unit }) {
  const theme = useTheme()
  return (
    <View style={[styles.row, { borderBottomColor: theme.border }]}>
      <Text style={[styles.day, { color: theme.title }]}>{dayName(date, index)}</Text>
      <Ionicons name={weatherIcon(code, 1)} size={24} color={Colors.primary} style={{ width: 36 }} />
      <Text style={[styles.rain, { color: theme.text }]}>
        {rain !== null && rain !== undefined ? `${rain}%` : ''}
      </Text>
      <Text style={[styles.min, { color: theme.iconColor }]}>{formatTemp(min, unit)}</Text>
      <Text style={[styles.max, { color: theme.title }]}>{formatTemp(max, unit)}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 0.5 },
  day: { width: 60, fontWeight: '700' },
  rain: { flex: 1, fontSize: 12 },
  min: { width: 44, textAlign: 'right' },
  max: { width: 44, textAlign: 'right', fontWeight: '800' },
})
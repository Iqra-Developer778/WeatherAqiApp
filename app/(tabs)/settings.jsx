import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import { useApp } from '../../context/AppContext'
import GradientHeader from '../../components/GradientHeader'
import Button from '../../components/Button'
import useTheme from '../../hooks/useTheme'
import { Colors, shadow } from '../../constants/Colors'

const LIMITS = [
  { value: 100, label: '100', note: 'Very sensitive' },
  { value: 150, label: '150', note: 'Recommended' },
  { value: 200, label: '200', note: 'Only when bad' },
]

export default function Settings() {
  const theme = useTheme()
  const { session } = useAuth()
  const { settings, updateSettings } = useApp()

  const name = session?.user?.user_metadata?.full_name || 'User'

  const save = async (patch) => {
    const err = await updateSettings(patch)
    if (err) Alert.alert('Error', err.message)
  }

  const Segment = ({ options, value, onChange }) => (
    <View style={styles.segRow}>
      {options.map((o) => {
        const selected = value === o.value
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            style={[
              styles.seg,
              {
                backgroundColor: selected ? Colors.primary : theme.background,
                borderColor: selected ? Colors.primary : theme.border,
              },
            ]}
          >
            <Text style={{ color: selected ? '#fff' : theme.title, fontWeight: '800', fontSize: 16 }}>{o.label}</Text>
            {o.note && <Text style={{ color: selected ? 'rgba(255,255,255,0.85)' : theme.text, fontSize: 11 }}>{o.note}</Text>}
          </Pressable>
        )
      })}
    </View>
  )

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <GradientHeader style={{ alignItems: 'center' }}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{session?.user?.email}</Text>
      </GradientHeader>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={[styles.card, shadow, { backgroundColor: theme.uiBackground }]}>
          <View style={styles.titleRow}>
            <Ionicons name="warning-outline" size={20} color={Colors.danger} />
            <Text style={[styles.cardTitle, { color: theme.title }]}>Smog alert limit</Text>
          </View>
          <Text style={{ color: theme.text, marginBottom: 12 }}>
            Show a red alert on the Weather screen when AQI goes above this number.
          </Text>
          <Segment options={LIMITS} value={settings.aqi_threshold} onChange={(v) => save({ aqi_threshold: v })} />
        </View>

        <View style={[styles.card, shadow, { backgroundColor: theme.uiBackground }]}>
          <View style={styles.titleRow}>
            <Ionicons name="thermometer-outline" size={20} color={Colors.primary} />
            <Text style={[styles.cardTitle, { color: theme.title }]}>Temperature unit</Text>
          </View>
          <Segment
            options={[{ value: 'C', label: '°C' }, { value: 'F', label: '°F' }]}
            value={settings.unit}
            onChange={(v) => save({ unit: v })}
          />
        </View>

        <Text style={{ color: theme.iconColor, textAlign: 'center', fontSize: 12, marginBottom: 6 }}>
          Weather and air quality data by Open-Meteo.com
        </Text>

        <Button title="Log out" icon="log-out-outline" variant="outline" onPress={() => supabase.auth.signOut()} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  avatar: { width: 76, height: 76, borderRadius: 38, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: Colors.primary, fontSize: 34, fontWeight: '800' },
  name: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 10 },
  email: { color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  card: { borderRadius: 20, padding: 16, marginBottom: 14 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  cardTitle: { fontSize: 16, fontWeight: '800', marginLeft: 8 },
  segRow: { flexDirection: 'row' },
  seg: { flex: 1, borderWidth: 1.5, borderRadius: 14, paddingVertical: 12, alignItems: 'center', marginRight: 8 },
})
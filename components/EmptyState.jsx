import { Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import useTheme from '../hooks/useTheme'
import { Colors } from '../constants/Colors'

export default function EmptyState({ icon = 'cloud-outline', title, subtitle }) {
  const theme = useTheme()
  return (
    <View style={{ alignItems: 'center', marginTop: 50, paddingHorizontal: 30 }}>
      <View style={{ width: 90, height: 90, borderRadius: 45, backgroundColor: theme.soft, justifyContent: 'center', alignItems: 'center' }}>
        <Ionicons name={icon} size={44} color={Colors.primary} />
      </View>
      <Text style={{ color: theme.title, fontSize: 18, fontWeight: '700', marginTop: 16 }}>{title}</Text>
      {subtitle && <Text style={{ color: theme.text, textAlign: 'center', marginTop: 6 }}>{subtitle}</Text>}
    </View>
  )
}
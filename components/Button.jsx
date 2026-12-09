import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../constants/Colors'
import useTheme from '../hooks/useTheme'

// variant: primary | outline | soft | danger
export default function Button({ title, onPress, loading = false, variant = 'primary', icon, style, small = false }) {
  const theme = useTheme()

  const looks = {
    primary: { bg: Colors.primary, color: '#fff', border: Colors.primary },
    outline: { bg: 'transparent', color: Colors.primary, border: Colors.primary },
    soft: { bg: theme.soft, color: Colors.primary, border: theme.soft },
    danger: { bg: 'transparent', color: Colors.danger, border: Colors.danger },
  }[variant]

  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={({ pressed }) => [
        styles.button,
        small && styles.small,
        {
          backgroundColor: looks.bg,
          borderColor: looks.border,
          opacity: pressed || loading ? 0.7 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={looks.color} />
      ) : (
        <>
          {icon && <Ionicons name={icon} size={small ? 16 : 19} color={looks.color} style={{ marginRight: title ? 6 : 0 }} />}
          <Text style={[styles.text, small && { fontSize: 14 }, { color: looks.color }]}>{title}</Text>
        </>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    marginTop: 6,
  },
  small: { paddingVertical: 10, paddingHorizontal: 14, marginTop: 0 },
  text: { fontWeight: '700', fontSize: 16 },
})
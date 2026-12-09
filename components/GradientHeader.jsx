import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Colors } from '../constants/Colors'

export default function GradientHeader({ children, colors = Colors.gradient, style }) {
  const insets = useSafeAreaInsets()
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        {
          paddingTop: insets.top + 14,
          paddingHorizontal: 20,
          paddingBottom: 24,
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        },
        style,
      ]}
    >
      {children}
    </LinearGradient>
  )
}
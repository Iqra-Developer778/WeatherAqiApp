import { useColorScheme } from 'react-native'
import { Colors } from '../constants/Colors'

export default function useTheme() {
  const scheme = useColorScheme()
  return Colors[scheme] ?? Colors.light
}
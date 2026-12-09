import { Platform } from 'react-native'
import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import useTheme from '../../hooks/useTheme'
import { Colors } from '../../constants/Colors'

const tab = (title, icon) => ({
  title,
  tabBarIcon: ({ color, size, focused }) => (
    <Ionicons name={focused ? icon : `${icon}-outline`} size={size} color={color} />
  ),
})

export default function TabsLayout() {
  const theme = useTheme()

  return (
    <Tabs
      screenOptions={{
        headerShown: false, // har screen apna gradient header khud banati hai
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: theme.iconColor,
        tabBarLabelStyle: { fontWeight: '700', fontSize: 11 },
        tabBarStyle: {
          backgroundColor: theme.navBackground,
          borderTopColor: theme.border,
          height: Platform.OS === 'ios' ? 88 : 66,
          paddingTop: 6,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
        },
      }}
    >
      <Tabs.Screen name="index" options={tab('Weather', 'partly-sunny')} />
      <Tabs.Screen name="search" options={tab('Search', 'search')} />
      <Tabs.Screen name="saved" options={tab('Saved', 'heart')} />
      <Tabs.Screen name="settings" options={tab('Settings', 'settings')} />
    </Tabs>
  )
}
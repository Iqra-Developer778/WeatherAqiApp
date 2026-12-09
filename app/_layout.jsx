import { useEffect } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { Stack, useRouter, useSegments } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { AuthProvider, useAuth } from '../context/AuthContext'
import { AppProvider } from '../context/AppContext'
import { Colors } from '../constants/Colors'

function RootNavigation() {
  const { session, loading } = useAuth()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    const inAuthScreens = segments[0] === 'login' || segments[0] === 'signup'

    if (!session && !inAuthScreens) {
      router.replace('/login')       // login nahi hai -> login page
    } else if (session && inAuthScreens) {
      router.replace('/')            // login hai -> home
    }
  }, [session, loading, segments])

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    )
  }

  return <Stack screenOptions={{ headerShown: false }} />
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppProvider>
        <StatusBar style="auto" />
        <RootNavigation />
      </AppProvider>
    </AuthProvider>
  )
}
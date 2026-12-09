import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '../constants/Colors'
import useTheme from '../hooks/useTheme'

// Login aur Signup ka common design: upar gradient logo, neeche card
export default function AuthLayout({ title, subtitle, children }) {
  const theme = useTheme()
  return (
    <LinearGradient colors={Colors.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <View style={styles.hero}>
              <View style={styles.logo}>
                <Ionicons name="partly-sunny" size={46} color={Colors.primary} />
              </View>
              <Text style={styles.appName}>Weather and Air</Text>
              <Text style={styles.tagline}>Know the weather. Breathe safe.</Text>
            </View>

            <View style={[styles.sheet, { backgroundColor: theme.background }]}>
              <Text style={[styles.title, { color: theme.title }]}>{title}</Text>
              <Text style={[styles.subtitle, { color: theme.text }]}>{subtitle}</Text>
              {children}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', paddingVertical: 28 },
  logo: {
    width: 84, height: 84, borderRadius: 42, backgroundColor: '#fff',
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 8,
  },
  appName: { color: '#fff', fontSize: 28, fontWeight: '800', marginTop: 14 },
  tagline: { color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  sheet: { flex: 1, borderTopLeftRadius: 34, borderTopRightRadius: 34, padding: 24, paddingTop: 28 },
  title: { fontSize: 24, fontWeight: '800' },
  subtitle: { marginTop: 4, marginBottom: 22 },
})
import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { useApp } from '../../context/AppContext'
import GradientHeader from '../../components/GradientHeader'
import Input from '../../components/Input'
import EmptyState from '../../components/EmptyState'
import useTheme from '../../hooks/useTheme'
import { Colors, shadow } from '../../constants/Colors'
import { searchCities } from '../../lib/weather'

export default function Search() {
  const theme = useTheme()
  const { setCity, isFavorite, addFavorite, removeFavorite } = useApp()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  // User type karna roke to 0.5 second baad search (debounce)
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([])
      setSearched(false)
      return
    }
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        setResults(await searchCities(query.trim()))
        setSearched(true)
      } catch (e) {
        Alert.alert('Error', 'Search failed. Check your internet.')
      }
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [query])

  const openCity = async (item) => {
    await setCity(item)
    router.navigate('/')
  }

  const toggleFavorite = async (item) => {
    const err = isFavorite(item) ? await removeFavorite(item) : await addFavorite(item)
    if (err) Alert.alert('Error', err.message)
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <GradientHeader>
        <Text style={styles.headerTitle}>Search city</Text>
        <Text style={styles.headerSub}>Weather and air quality anywhere in the world</Text>
        <Input
          icon="search"
          placeholder="e.g. Lahore, Beijing, London"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          containerStyle={{ marginTop: 16, marginBottom: 0, borderColor: 'transparent' }}
        />
      </GradientHeader>

      <FlatList
        data={results}
        keyExtractor={(item) => `${item.latitude},${item.longitude}`}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => openCity(item)}
            style={[styles.row, shadow, { backgroundColor: theme.uiBackground }]}
          >
            <View style={[styles.iconBox, { backgroundColor: theme.soft }]}>
              <Ionicons name="location" size={22} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.name, { color: theme.title }]}>{item.name}</Text>
              <Text style={{ color: theme.text }} numberOfLines={1}>
                {[item.admin1, item.country].filter(Boolean).join(', ')}
              </Text>
            </View>
            <Pressable onPress={() => toggleFavorite(item)} hitSlop={12}>
              <Ionicons
                name={isFavorite(item) ? 'heart' : 'heart-outline'}
                size={26}
                color={isFavorite(item) ? Colors.danger : theme.iconColor}
              />
            </Pressable>
          </Pressable>
        )}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 40 }} />
          ) : searched ? (
            <EmptyState icon="search-outline" title="No city found" subtitle="Check the spelling or try a nearby city." />
          ) : (
            <EmptyState icon="earth-outline" title="Find any city" subtitle="Type at least 2 letters to start searching." />
          )
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  headerTitle: { color: '#fff', fontSize: 26, fontWeight: '800' },
  headerSub: { color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', borderRadius: 18, padding: 14, marginBottom: 12 },
  iconBox: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  name: { fontSize: 16, fontWeight: '800' },
})
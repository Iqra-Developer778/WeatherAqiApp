import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'

// Default city: Multan
const DEFAULT_CITY = {
  name: 'Multan',
  admin1: 'Punjab',
  country: 'Pakistan',
  latitude: 30.1978,
  longitude: 71.4711,
}
const DEFAULT_SETTINGS = { aqi_threshold: 150, unit: 'C' }

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const { session } = useAuth()
  const [city, setCityState] = useState(DEFAULT_CITY)
  const [favorites, setFavorites] = useState([])
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)

  const loadFavorites = useCallback(async () => {
    const { data, error } = await supabase
      .from('favorite_cities')
      .select('*')
      .order('created_at', { ascending: false })
    if (!error) setFavorites(data)
  }, [])

  // Login hone par: last city, favorites aur settings Supabase se lao
  useEffect(() => {
    if (!session) {
      setFavorites([])
      setSettings(DEFAULT_SETTINGS)
      return
    }
    const init = async () => {
      const saved = await AsyncStorage.getItem('last_city')
      if (saved) {
        try {
          setCityState(JSON.parse(saved))
        } catch (e) {}
      }
      await loadFavorites()

      const { data } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', session.user.id)
        .maybeSingle()

      if (data) {
        setSettings({ aqi_threshold: data.aqi_threshold, unit: data.unit })
      } else {
        await supabase.from('user_settings').insert({ user_id: session.user.id })
      }
    }
    init()
  }, [session?.user?.id, loadFavorites])

  const setCity = async (newCity) => {
    setCityState(newCity)
    await AsyncStorage.setItem('last_city', JSON.stringify(newCity))
  }

  const isFavorite = (c) =>
    favorites.some(
      (f) => Math.abs(f.latitude - c.latitude) < 0.01 && Math.abs(f.longitude - c.longitude) < 0.01
    )

  const addFavorite = async (c) => {
    const { error } = await supabase.from('favorite_cities').insert({
      user_id: session.user.id,
      name: c.name,
      admin1: c.admin1,
      country: c.country,
      latitude: c.latitude,
      longitude: c.longitude,
    })
    if (error && error.code !== '23505') return error
    await loadFavorites()
    return null
  }

  const removeFavorite = async (c) => {
    const fav = favorites.find(
      (f) => Math.abs(f.latitude - c.latitude) < 0.01 && Math.abs(f.longitude - c.longitude) < 0.01
    )
    if (!fav) return null
    const { error } = await supabase.from('favorite_cities').delete().eq('id', fav.id)
    if (error) return error
    await loadFavorites()
    return null
  }

  const updateSettings = async (patch) => {
    const merged = { ...settings, ...patch }
    setSettings(merged)
    const { error } = await supabase.from('user_settings').upsert(
      { user_id: session.user.id, ...merged, updated_at: new Date().toISOString() },
      { onConflict: 'user_id' }
    )
    return error
  }

  return (
    <AppContext.Provider
      value={{ city, setCity, favorites, isFavorite, addFavorite, removeFavorite, settings, updateSettings }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
import { useState } from 'react'
import { Alert, Pressable, Text } from 'react-native'
import { router } from 'expo-router'
import { supabase } from '../lib/supabase'
import AuthLayout from '../components/AuthLayout'
import Input from '../components/Input'
import Button from '../components/Button'
import { Colors } from '../constants/Colors'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing info', 'Enter your email and password.')
      return
    }
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    setLoading(false)
    if (error) Alert.alert('Login failed', error.message)
    // success par _layout.jsx khud home par bhej dega
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to see your cities">
      <Input icon="mail-outline" placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Input icon="lock-closed-outline" placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />

      <Button title="Log in" onPress={handleLogin} loading={loading} />

      <Pressable onPress={() => router.push('/signup')}>
        <Text style={{ textAlign: 'center', marginTop: 22, color: Colors.primary, fontWeight: '700' }}>
          No account? Sign up
        </Text>
      </Pressable>
    </AuthLayout>
  )
}
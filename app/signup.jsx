import { useState } from 'react'
import { Alert, Pressable, Text } from 'react-native'
import { router } from 'expo-router'
import { supabase } from '../lib/supabase'
import AuthLayout from '../components/AuthLayout'
import Input from '../components/Input'
import Button from '../components/Button'
import { Colors } from '../constants/Colors'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async () => {
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert('Missing info', 'Fill in all fields.')
      return
    }
    if (password.length < 6) {
      Alert.alert('Weak password', 'Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: name.trim() } },
    })
    setLoading(false)

    if (error) Alert.alert('Sign up failed', error.message)
    // Confirm email OFF hai to user seedha login ho kar home par chala jata hai
  }

  return (
    <AuthLayout title="Create account" subtitle="Save your favorite cities and alerts">
      <Input icon="person-outline" placeholder="Your name" value={name} onChangeText={setName} />
      <Input icon="mail-outline" placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Input icon="lock-closed-outline" placeholder="Password (min 6)" secureTextEntry value={password} onChangeText={setPassword} />

      <Button title="Create account" onPress={handleSignup} loading={loading} />

      <Pressable onPress={() => router.push('/login')}>
        <Text style={{ textAlign: 'center', marginTop: 22, marginBottom: 30, color: Colors.primary, fontWeight: '700' }}>
          Already have an account? Log in
        </Text>
      </Pressable>
    </AuthLayout>
  )
}
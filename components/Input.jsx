import { useState } from 'react'
import { Pressable, StyleSheet, TextInput, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import useTheme from '../hooks/useTheme'
import { Colors } from '../constants/Colors'

export default function Input({ icon, secureTextEntry, containerStyle, ...props }) {
  const theme = useTheme()
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(!!secureTextEntry)

  return (
    <View
      style={[
        styles.wrap,
        {
          backgroundColor: theme.uiBackground,
          borderColor: focused ? Colors.primary : theme.border,
        },
        containerStyle,
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={20}
          color={focused ? Colors.primary : theme.iconColor}
          style={{ marginRight: 10 }}
        />
      )}
      <TextInput
        {...props}
        secureTextEntry={hidden}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholderTextColor={theme.iconColor}
        style={[styles.input, { color: theme.title }]}
      />
      {secureTextEntry && (
        <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
          <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={20} color={theme.iconColor} />
        </Pressable>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  input: { flex: 1, paddingVertical: 14, fontSize: 16 },
})
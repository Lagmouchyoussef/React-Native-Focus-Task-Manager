import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function ThemeButton() {
  const { dark, theme, toggleTheme } = useTheme();

  return (
    <View style={styles.row}>
      <Text style={{ color: theme.text }}>Dark mode</Text>
      <Switch value={dark} onValueChange={toggleTheme} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
});

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [active]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  const resetTimer = () => {
    setActive(false);
    setSeconds(0);
  };

  return (
    <View style={styles.box}>
      <Text style={styles.time}>{mm}:{ss}</Text>
      <View style={styles.row}>
        <Button title={active ? 'Pause' : 'Start'} onPress={() => setActive(a => !a)} />
        <Button title="Reset" onPress={resetTimer} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    gap: 8,
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: '#f2f2f2',
  },
  time: { fontSize: 36, fontWeight: 'bold', color: '#1a1a1a' },
  row: { flexDirection: 'row', gap: 12 },
});

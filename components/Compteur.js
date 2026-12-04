import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Compteur() {
  const [count, setCount] = useState(0);

  const plusTroisFaux = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const plusTroisJuste = () => {
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
  };

  return (
    <View style={styles.box}>
      <Text style={styles.valeur}>{count}</Text>
      <View style={styles.ligne}>
        <Button title="-1" onPress={() => setCount(c => c - 1)} />
        <Button title="Reset" onPress={() => setCount(0)} />
        <Button title="+1" onPress={() => setCount(c => c + 1)} />
      </View>
      <View style={styles.ligne}>
        <Button title="+3 (version 1)" onPress={plusTroisFaux} />
        <Button title="+3 (version 2)" onPress={plusTroisJuste} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: 16, padding: 16 },
  valeur: { fontSize: 56, fontWeight: 'bold' },
  ligne: { flexDirection: 'row', gap: 12 },
});

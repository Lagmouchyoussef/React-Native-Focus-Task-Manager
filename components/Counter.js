import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Counter() {
  const [count, setCount] = useState(0);

  const addThreeWrong = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const addThreeCorrect = () => {
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
  };

  return (
    <View style={styles.box}>
      <Text style={styles.value}>{count}</Text>
      <View style={styles.row}>
        <Button title="-1" onPress={() => setCount(c => c - 1)} />
        <Button title="Reset" onPress={() => setCount(0)} />
        <Button title="+1" onPress={() => setCount(c => c + 1)} />
      </View>
      <View style={styles.row}>
        <Button title="+3 (version 1)" onPress={addThreeWrong} />
        <Button title="+3 (version 2)" onPress={addThreeCorrect} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: 16, padding: 16 },
  value: { fontSize: 56, fontWeight: 'bold' },
  row: { flexDirection: 'row', gap: 12 },
});

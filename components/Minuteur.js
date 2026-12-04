import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Minuteur() {
  const [secondes, setSecondes] = useState(0);
  const [actif, setActif] = useState(false);

  useEffect(() => {
    if (!actif) return;
    const id = setInterval(() => {
      setSecondes(s => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [actif]);

  const mm = String(Math.floor(secondes / 60)).padStart(2, '0');
  const ss = String(secondes % 60).padStart(2, '0');

  const remettreAZero = () => {
    setActif(false);
    setSecondes(0);
  };

  return (
    <View style={styles.box}>
      <Text style={styles.temps}>{mm}:{ss}</Text>
      <View style={styles.ligne}>
        <Button title={actif ? 'Pause' : 'Démarrer'} onPress={() => setActif(a => !a)} />
        <Button title="Zéro" onPress={remettreAZero} />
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
  temps: { fontSize: 36, fontWeight: 'bold', color: '#1a1a1a' },
  ligne: { flexDirection: 'row', gap: 12 },
});

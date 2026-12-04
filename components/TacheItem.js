import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function TacheItem({ tache, onBasculer, onSupprimer }) {
  return (
    <View style={styles.ligne}>
      <Pressable style={styles.zone} onPress={() => onBasculer(tache.id)}>
        <Text style={[styles.texte, tache.faite && styles.faite]}>
          {tache.faite ? '[x] ' : '[ ] '}{tache.titre}
        </Text>
      </Pressable>
      <Pressable onPress={() => onSupprimer(tache.id)}>
        <Text style={styles.suppr}>Supprimer</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#dddddd',
  },
  zone: { flex: 1 },
  texte: { fontSize: 16, color: '#1a1a1a' },
  faite: { textDecorationLine: 'line-through', color: '#999999' },
  suppr: { color: '#c62828' },
});

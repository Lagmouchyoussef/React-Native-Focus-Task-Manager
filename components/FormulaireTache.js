import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function FormulaireTache({ onAjouter }) {
  const [titre, setTitre] = useState('');
  const titreValide = titre.trim().length >= 3;

  const valider = () => {
    if (!titreValide) return;
    onAjouter(titre.trim());
    setTitre('');
  };

  return (
    <View style={styles.box}>
      <TextInput
        style={styles.input}
        value={titre}
        onChangeText={setTitre}
        placeholder="Nouvelle tâche (3 caractères minimum)"
        onSubmitEditing={valider}
      />
      <Button title="Ajouter" onPress={valider} disabled={!titreValide} />
      <Text style={styles.apercu}>Aperçu : {titre || '(vide)'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 8, marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#ffffff',
    color: '#1a1a1a',
  },
  apercu: { color: '#888888' },
});

import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import FormulaireTache from './FormulaireTache';
import TacheItem from './TacheItem';
import Minuteur from './Minuteur';

export default function EcranTaches() {
  const [taches, setTaches] = useState([]);
  const [chargement, setChargement] = useState(true);

  // Chargement simulé, une seule fois au montage
  useEffect(() => {
    const timer = setTimeout(() => {
      setTaches([
        { id: '1', titre: 'Relire le cours sur les hooks', faite: false },
        { id: '2', titre: 'Terminer le TP', faite: true },
      ]);
      setChargement(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const restantes = taches.filter(t => !t.faite).length;

  // Réagir à chaque changement de restantes
  useEffect(() => {
    console.log(`Il reste ${restantes} tâche(s) à faire`);
  }, [restantes]);

  const ajouter = (titre) => {
    const nouvelle = { id: Date.now().toString(), titre, faite: false };
    setTaches(liste => [nouvelle, ...liste]);
  };

  const basculer = (id) => {
    setTaches(liste =>
      liste.map(t => (t.id === id ? { ...t, faite: !t.faite } : t))
    );
  };

  const supprimer = (id) => {
    setTaches(liste => liste.filter(t => t.id !== id));
  };

  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" />
        <Text>Chargement des tâches...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Focus : {restantes} à faire</Text>
      <Minuteur />
      <FormulaireTache onAjouter={ajouter} />
      <FlatList
        data={taches}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TacheItem tache={item} onBasculer={basculer} onSupprimer={supprimer} />
        )}
        ListEmptyComponent={<Text style={styles.vide}>Aucune tâche pour le moment.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 16, backgroundColor: '#ffffff' },
  centre: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  titre: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, color: '#1a1a1a' },
  vide: { color: '#999999', textAlign: 'center', marginTop: 20 },
});

import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const isTitleValid = title.trim().length >= 3;

  const submit = () => {
    if (!isTitleValid) return;
    onAdd(title.trim());
    setTitle('');
  };

  return (
    <View style={styles.box}>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="New task (3 characters minimum)"
        onSubmitEditing={submit}
      />
      <Button title="Add" onPress={submit} disabled={!isTitleValid} />
      <Text style={styles.preview}>Preview: {title || '(empty)'}</Text>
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
  preview: { color: '#888888' },
});

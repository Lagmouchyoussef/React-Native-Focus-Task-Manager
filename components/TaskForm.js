import React, { useState, memo } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

function TaskForm({ onAdd }) {
  console.log('Rendering TaskForm');
  const [title, setTitle] = useState('');
  const isTitleValid = title.trim().length >= 3;

  const handleSubmit = () => {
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
        placeholder="New task (min 3 characters)"
        onSubmitEditing={handleSubmit}
      />
      <Button title="Add" onPress={handleSubmit} disabled={!isTitleValid} />
      <Text style={styles.preview}>Preview: {title || '(empty)'}</Text>
    </View>
  );
}

export default memo(TaskForm);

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
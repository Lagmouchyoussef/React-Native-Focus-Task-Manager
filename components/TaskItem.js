import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={styles.row}>
      <Pressable style={styles.area} onPress={() => onToggle(task.id)}>
        <Text style={[styles.text, task.done && styles.done]}>
          {task.done ? '[x] ' : '[ ] '}{task.title}
        </Text>
      </Pressable>
      <Pressable onPress={() => onDelete(task.id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#dddddd',
  },
  area: { flex: 1 },
  text: { fontSize: 16, color: '#1a1a1a' },
  done: { textDecorationLine: 'line-through', color: '#999999' },
  deleteText: { color: '#c62828' },
});

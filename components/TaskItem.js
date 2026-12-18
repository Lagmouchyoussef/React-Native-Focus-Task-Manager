import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useTasksStore } from '../store/useTasksStore';

export default function TaskItem({ task }) {
  const { theme } = useTheme();
  const toggleTask = useTasksStore((s) => s.toggleTask);
  const deleteTask = useTasksStore((s) => s.deleteTask);

  return (
    <View style={styles.row}>
      <Pressable style={styles.area} onPress={() => toggleTask(task.id)}>
        <Text style={[styles.text, { color: theme.text }, task.done && styles.done]}>
          {task.done ? '[x] ' : '[ ] '}{task.title}
        </Text>
      </Pressable>
      <Pressable onPress={() => deleteTask(task.id)}>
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
  text: { fontSize: 16 },
  done: { textDecorationLine: 'line-through', color: '#999999' },
  deleteText: { color: '#c62828' },
});
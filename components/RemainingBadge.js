import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useTasksStore } from '../store/useTasksStore';

export default function RemainingBadge() {
  const remaining = useTasksStore((s) => s.tasks.filter((t) => !t.done).length);
  return <Text style={styles.badge}>{remaining} to do</Text>;
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#1565c0',
    color: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
    fontWeight: 'bold',
  },
});

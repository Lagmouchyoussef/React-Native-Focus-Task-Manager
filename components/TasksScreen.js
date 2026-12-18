import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button, StyleSheet } from 'react-native';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import Timer from './Timer';
import ThemeButton from './ThemeButton';
import RemainingBadge from './RemainingBadge';
import { useTheme } from '../context/ThemeContext';
import { useTasksStore } from '../store/useTasksStore';

export default function TasksScreen() {
  const { theme } = useTheme();
  const tasks = useTasksStore((s) => s.tasks);
  const loadTasks = useTasksStore((s) => s.loadTasks);
  const addTask = useTasksStore((s) => s.addTask);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTasks([
        { id: '1', title: 'Review hooks lecture', done: false },
        { id: '2', title: 'Finish TP3', done: true },
      ]);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [loadTasks]);

  const displayedTasks = useMemo(() => {
    console.log('Computing filtered list');
    if (filter === 'active') return tasks.filter((t) => !t.done);
    if (filter === 'done') return tasks.filter((t) => t.done);
    return tasks;
  }, [tasks, filter]);

  const stats = useMemo(() => {
    console.log('Computing stats');
    const doneCount = tasks.filter((t) => t.done).length;
    const percentage = tasks.length === 0 ? 0 : Math.round((doneCount * 100) / tasks.length);
    return { total: tasks.length, doneCount, percentage };
  }, [tasks]);

  const addAndShow = useCallback(
    (title) => {
      addTask(title);
      setFilter('all');
    },
    [addTask]
  );

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" />
        <Text style={{ color: theme.text }}>Loading tasks...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Focus</Text>
        <RemainingBadge />
      </View>
      <ThemeButton />
      <Timer />
      <TaskForm onAdd={addAndShow} />
      <View style={styles.filters}>
        <Button
          title="All"
          onPress={() => setFilter('all')}
          color={filter === 'all' ? '#1565c0' : '#9e9e9e'}
        />
        <Button
          title="Active"
          onPress={() => setFilter('active')}
          color={filter === 'active' ? '#1565c0' : '#9e9e9e'}
        />
        <Button
          title="Done"
          onPress={() => setFilter('done')}
          color={filter === 'done' ? '#1565c0' : '#9e9e9e'}
        />
      </View>
      <Text style={[styles.stats, { color: theme.text }]}>
        {stats.doneCount}/{stats.total} completed ({stats.percentage}%)
      </Text>
      <FlatList
        data={displayedTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskItem task={item} />}
        ListEmptyComponent={<Text style={styles.empty}>No tasks to display.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: { fontSize: 24, fontWeight: 'bold' },
  filters: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  stats: { marginBottom: 8 },
  empty: { color: '#999999', textAlign: 'center', marginTop: 20 },
});
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import Timer from './Timer';
import ThemeButton from './ThemeButton';
import { useTheme } from '../context/ThemeContext';

export default function TasksScreen() {
  const { theme } = useTheme();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTasks([
        { id: '1', title: 'Review the React Hooks lesson', done: false },
        { id: '2', title: 'Complete Lab 7', done: true },
      ]);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const remaining = tasks.filter(t => !t.done).length;

  useEffect(() => {
    console.log(`${remaining} task(s) remaining`);
  }, [remaining]);

  const addTask = (title) => {
    const newTask = { id: Date.now().toString(), title, done: false };
    setTasks(list => [newTask, ...list]);
  };

  const toggleTask = (id) => {
    setTasks(list =>
      list.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks(list => list.filter(t => t.id !== id));
  };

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
      <Text style={[styles.title, { color: theme.text }]}>Focus: {remaining} to do</Text>
      <ThemeButton />
      <Timer />
      <TaskForm onAdd={addTask} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} onDelete={deleteTask} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  empty: { color: '#999999', textAlign: 'center', marginTop: 20 },
});

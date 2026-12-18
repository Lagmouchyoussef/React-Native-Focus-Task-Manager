import { create } from 'zustand';

export const useTasksStore = create((set) => ({
  tasks: [],
  loadTasks: (list) => set({ tasks: list }),
  addTask: (title) =>
    set((state) => ({
      tasks: [{ id: Date.now().toString(), title, done: false }, ...state.tasks],
    })),
  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    })),
  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),
}));
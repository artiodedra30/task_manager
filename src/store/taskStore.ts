import { create } from "zustand";

import { TaskState } from "@/types/task";

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  loading: false,
  error: null,
  setTasks: (tasks) => set({ tasks }),
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  updateTask: (id, updatedTask) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, ...updatedTask } : t
      ),
    })),
  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),
  deleteTasksByProject: (projectId) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.projectId !== projectId),
    })),
  getTasksByProject: (projectId) =>
    get().tasks.filter((t) => t.projectId === projectId),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));

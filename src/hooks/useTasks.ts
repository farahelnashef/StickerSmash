import { data, Task } from "@/constants/data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "@my_tasks_v1";

type StoreState = {
  tasks: Task[];
  loading: boolean;
};

let state: StoreState = {
  tasks: data,
  loading: true,
};

const listeners = new Set<() => void>();

let initialization: Promise<void> | null = null;
let idCounter = 0;

const notify = () => {
  listeners.forEach((listener) => listener());
};

const setState = (next: StoreState) => {
  state = next;
  notify();
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => state;

const saveTasks = async (tasks: Task[]) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Save tasks error:", error);
  }
};

export const initializeTasks = () => {
  if (initialization) return initialization;

  initialization = (async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);

      if (saved !== null) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setState({
            tasks: parsed,
            loading: false,
          });
          return;
        }
      }

      await saveTasks(state.tasks);
    } catch (error) {
      console.error("Load tasks error:", error);
    }

    setState({
      tasks: state.tasks,
      loading: false,
    });
  })();

  return initialization;
};

const commit = (tasks: Task[]) => {
  setState({
    tasks,
    loading: false,
  });

  void saveTasks(tasks);
};

export const addTask = (task: Omit<Task, "id">) => {
  const newTask: Task = {
    ...task,
    id: `task-${Date.now()}-${idCounter++}`,
  };

  commit([...state.tasks, newTask]);

  return newTask;
};

export const updateTask = (id: string, updates: Partial<Omit<Task, "id">>) => {
  const updatedTasks = state.tasks.map((task) =>
    task.id === id ? { ...task, ...updates } : task,
  );

  commit(updatedTasks);
};

export const deleteTask = (id: string) => {
  commit(state.tasks.filter((task) => task.id !== id));
};

export const toggleTask = (id: string) => {
  const updatedTasks = state.tasks.map((task) =>
    task.id === id ? { ...task, statos: !task.statos } : task,
  );

  commit(updatedTasks);
};

export const useTasks = () => {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    void initializeTasks();
  }, []);

  return snapshot;
};

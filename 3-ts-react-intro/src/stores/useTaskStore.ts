import { create } from "zustand";
import type { TaskListType, TaskType } from "../types/TaskTypes";
import { persist } from "zustand/middleware";

type TaskStoreType = {
  tasks: TaskListType;
  storeTask: (titel: string) => void;
  completeTask: (id: number) => void;
  deleteTask: (id: number) => void;
};

const useTaskStore = create<TaskStoreType>()(
  persist(
    (set) => ({
      tasks: [
        { id: 1, title: "Task 1", isCompleted: false },
        { id: 2, title: "Task 2", isCompleted: true },
        { id: 3, title: "Task 3", isCompleted: false },
      ],
      storeTask: (title: string) => {
        const newTask: TaskType = {
          id: Date.now(),
          title,
          isCompleted: false,
        };
        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },
      completeTask: (id: number) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
          ),
        })),
      deleteTask: (id: number) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
    }),
    {
      name: "task-storage", // ← LocalStorage key
    }
  )
);

export default useTaskStore;

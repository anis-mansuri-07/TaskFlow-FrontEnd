// src/types/task.types.ts

// Based on  TaskPriority enum in Java

export type TaskPriority = "HIGH" | "MEDIUM" | "LOW";

// Based on  TaskStatus enum in Java

export type TaskStatus = "OPEN" | "CLOSED";

export const TaskPriorityOptions: TaskPriority[] = ["HIGH", "MEDIUM", "LOW"];

// Based on your TaskDto
export interface ITask {
  id: number;
  title: string;
  description?: string;
  dueTime?: string;
  priority: TaskPriority;
  status: TaskStatus;
}

// Based on  TaskListDto
export interface ITaskList {
  id: number;
  title: string;
  description?: string;
  count: number;
  progress: number;
  tasks: ITask[];
}

// --- Types for Creating/Updating ---

export type TCreateTaskList = {
  title: string;
  description?: string;
};

export type TUpdateTaskList = TCreateTaskList;

export type TCreateTask = {
  title: string;
  description?: string;
  dueTime?: string;
  priority?: TaskPriority;

  status?: TaskStatus;
};

export type TUpdateTask = {
  title: string;
  description?: string;
  dueTime?: string;
  priority: TaskPriority;
  status: TaskStatus;
};

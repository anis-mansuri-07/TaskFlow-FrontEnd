// src/services/taskListService.ts
import apiClient from "../api/apiClient";

import type {
  ITaskList,
  TCreateTaskList,
  TUpdateTaskList,
} from "../types/task.types";

// GET /api/task-lists
export const getAllTaskLists = async (): Promise<ITaskList[]> => {
  const response = await apiClient.get("/task-lists");
  return response.data;
};

// GET /api/task-lists/{id}
export const getTaskListById = async (id: number): Promise<ITaskList> => {
  const response = await apiClient.get(`/task-lists/${id}`);
  return response.data;
};

// POST /api/task-lists
export const createTaskList = async (
  data: TCreateTaskList
): Promise<ITaskList> => {
  const response = await apiClient.post("/task-lists", data);
  return response.data;
};

// PUT /api/task-lists/{id}
export const updateTaskList = async (
  id: number,
  data: TUpdateTaskList
): Promise<ITaskList> => {
  const response = await apiClient.put(`/task-lists/${id}`, data);
  return response.data;
};

// DELETE /api/task-lists/{id}
export const deleteTaskList = async (id: number): Promise<void> => {
  await apiClient.delete(`/task-lists/${id}`);
};

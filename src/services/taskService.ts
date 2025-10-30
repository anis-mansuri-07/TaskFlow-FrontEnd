// src/services/taskService.ts
import apiClient from "../api/apiClient";
import type { ITask, TCreateTask, TUpdateTask } from "../types/task.types";

// Base URL for tasks is always nested
const getTaskBaseUrl = (listId: number) => `/task-lists/${listId}/tasks`;

// GET /api/task-lists/{id}/tasks
export const getTasksForList = async (listId: number): Promise<ITask[]> => {
  const response = await apiClient.get(getTaskBaseUrl(listId));
  return response.data;
};

// GET /api/task-lists/{id}/tasks/{taskId}
export const getTaskById = async (
  listId: number,
  taskId: number
): Promise<ITask> => {
  const response = await apiClient.get(`${getTaskBaseUrl(listId)}/${taskId}`);
  return response.data;
};

// POST /api/task-lists/{id}/tasks
export const createTask = async (
  listId: number,
  data: TCreateTask
): Promise<ITask> => {
  const response = await apiClient.post(getTaskBaseUrl(listId), data);
  return response.data;
};

// PUT /api/task-lists/{id}/tasks/{taskId}
export const updateTask = async (
  listId: number,
  taskId: number,
  data: TUpdateTask
): Promise<ITask> => {
  const response = await apiClient.put(
    `${getTaskBaseUrl(listId)}/${taskId}`,
    data
  );
  return response.data;
};

// DELETE /api/task-lists/{id}/tasks/{taskId}
export const deleteTask = async (
  listId: number,
  taskId: number
): Promise<void> => {
  await apiClient.delete(`${getTaskBaseUrl(listId)}/${taskId}`);
};

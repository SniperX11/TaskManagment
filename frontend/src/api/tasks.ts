import apiClient from './axios';
import type { Task, CreateTaskRequest, UpdateTaskRequest } from '../types';

export const getProjectTasks = async (projectId: string): Promise<Task[]> => {
  const { data } = await apiClient.get<Task[]>(`/api/projects/${projectId}/tasks`);
  return data;
};

export const createTask = async (
  projectId: string,
  taskData: CreateTaskRequest
): Promise<Task> => {
  const { data } = await apiClient.post<Task>(`/api/projects/${projectId}/tasks`, taskData);
  return data;
};

export const updateTask = async (
  projectId: string,
  taskId: string,
  taskData: UpdateTaskRequest
): Promise<Task> => {
  const { data } = await apiClient.put<Task>(
    `/api/projects/${projectId}/tasks/${taskId}`,
    taskData
  );
  return data;
};

export const updateTaskStatus = async (taskId: string, status: string): Promise<Task> => {
  const { data } = await apiClient.patch<Task>(`/api/tasks/${taskId}/status`, { status });
  return data;
};

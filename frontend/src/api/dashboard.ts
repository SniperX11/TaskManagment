import apiClient from './axios';
import type { EmployeeSummary, EmployeeStatus, Task } from '../types';

export const getEmployeeSummary = async (): Promise<EmployeeSummary> => {
  const { data } = await apiClient.get<EmployeeSummary>('/api/dashboard/employee-summary');
  return data;
};

export const getEmployeeStatus = async (id: string): Promise<EmployeeStatus> => {
  const { data } = await apiClient.get<EmployeeStatus>(`/api/dashboard/employee/${id}`);
  return data;
};

export const getMyTasks = async (): Promise<Task[]> => {
  const { data } = await apiClient.get<Task[]>('/api/dashboard/my-tasks');
  return data;
};

import apiClient from './axios';
import type { Project, CreateProjectRequest, UpdateProjectRequest } from '../types';

export const getProjects = async (): Promise<Project[]> => {
  const { data } = await apiClient.get<Project[]>('/api/projects');
  return data;
};

export const getProject = async (id: string): Promise<Project> => {
  const { data } = await apiClient.get<Project>(`/api/projects/${id}`);
  return data;
};

export const createProject = async (projectData: CreateProjectRequest): Promise<Project> => {
  const { data } = await apiClient.post<Project>('/api/projects', projectData);
  return data;
};

export const updateProject = async (
  id: string,
  projectData: UpdateProjectRequest
): Promise<Project> => {
  const { data } = await apiClient.put<Project>(`/api/projects/${id}`, projectData);
  return data;
};

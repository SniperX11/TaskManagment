export interface User {
  userId: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'employee';
}

export interface AuthResponse {
  token: string;
  email: string;
  name: string;
  role: string;
  userId: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  status: string;
  startDate: string;
  endDate?: string;
  ownerId: string;
  ownerName: string;
}

export interface CreateProjectRequest {
  name: string;
  client: string;
  status: string;
  startDate: string;
  endDate?: string;
}

export interface UpdateProjectRequest {
  name?: string;
  client?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
}

export interface Task {
  id: string;
  projectId: string;
  projectName: string;
  assigneeId?: string;
  assigneeName?: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  assigneeId?: string;
  dueDate?: string;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  status?: 'todo' | 'in-progress' | 'done';
  priority?: 'low' | 'medium' | 'high';
  assigneeId?: string;
  dueDate?: string;
}

export interface UpcomingDeadline {
  taskId: string;
  taskTitle: string;
  projectName: string;
  dueDate: string;
}

export interface ProjectSummary {
  projectId: string;
  projectName: string;
  status: string;
  taskCount: number;
}

export interface EmployeeStatus {
  employeeId: string;
  name: string;
  email: string;
  projects: ProjectSummary[];
  totalTasks: number;
  todoTasks: number;
  inProgressTasks: number;
  doneTasks: number;
  upcomingDeadlines: UpcomingDeadline[];
}

export interface EmployeeSummary {
  employees: EmployeeStatus[];
}

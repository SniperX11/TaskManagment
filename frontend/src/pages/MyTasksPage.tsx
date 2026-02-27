import React from 'react';
import { useMyTasks } from '../hooks/useEmployeeStatus';
import { useUpdateTaskStatus } from '../hooks/useTasks';
import type { Task } from '../types';
import axios from 'axios';

const priorityConfig = {
  high: { label: 'High', classes: 'bg-red-100 text-red-700' },
  medium: { label: 'Medium', classes: 'bg-yellow-100 text-yellow-700' },
  low: { label: 'Low', classes: 'bg-green-100 text-green-700' },
};

const statusOptions: { value: Task['status']; label: string }[] = [
  { value: 'todo', label: 'Todo' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

type StatusGroup = 'todo' | 'in-progress' | 'done';

const groupConfig: Record<StatusGroup, { label: string; headerColor: string; bgColor: string }> = {
  todo: { label: 'To Do', headerColor: 'text-blue-700', bgColor: 'bg-blue-50' },
  'in-progress': { label: 'In Progress', headerColor: 'text-orange-700', bgColor: 'bg-orange-50' },
  done: { label: 'Done', headerColor: 'text-green-700', bgColor: 'bg-green-50' },
};

const MyTasksPage: React.FC = () => {
  const { data: tasks, isLoading, error } = useMyTasks();
  const updateStatus = useUpdateTaskStatus();

  const getErrorMessage = (err: unknown): string => {
    if (axios.isAxiosError(err)) {
      return (err.response?.data as { message?: string })?.message ?? err.message;
    }
    if (err instanceof Error) return err.message;
    return 'An error occurred';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-center">
          <svg className="animate-spin w-8 h-8 text-indigo-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-500 text-sm">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700 text-sm">
        {getErrorMessage(error)}
      </div>
    );
  }

  const tasksByStatus = (status: StatusGroup) =>
    (tasks ?? []).filter((t) => t.status === status);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
        <p className="text-gray-500 mt-1">
          {tasks?.length ?? 0} tasks assigned to you
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {(Object.keys(groupConfig) as StatusGroup[]).map((status) => {
          const config = groupConfig[status];
          const columnTasks = tasksByStatus(status);

          return (
            <div key={status} className={`rounded-xl p-4 ${config.bgColor}`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className={`font-semibold text-sm uppercase tracking-wide ${config.headerColor}`}>
                  {config.label}
                </h2>
                <span className="text-xs font-bold bg-white px-2 py-0.5 rounded-full text-gray-600 shadow-sm">
                  {columnTasks.length}
                </span>
              </div>

              <div className="space-y-3">
                {columnTasks.length === 0 ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <p className="text-sm text-gray-400">No tasks</p>
                  </div>
                ) : (
                  columnTasks.map((task) => {
                    const priority = priorityConfig[task.priority];
                    const isOverdue =
                      task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';

                    return (
                      <div
                        key={task.id}
                        className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="text-sm font-semibold text-gray-800 leading-snug flex-1">
                            {task.title}
                          </h4>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${priority.classes}`}>
                            {priority.label}
                          </span>
                        </div>

                        <p className="text-xs text-gray-500 mb-1">{task.projectName}</p>

                        {task.dueDate && (
                          <p className={`text-xs font-medium mb-3 ${isOverdue ? 'text-red-600' : 'text-gray-500'}`}>
                            {isOverdue ? '⚠ Overdue · ' : 'Due '}
                            {new Date(task.dueDate).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        )}

                        <select
                          value={task.status}
                          onChange={(e) =>
                            updateStatus.mutate({ taskId: task.id, status: e.target.value })
                          }
                          disabled={updateStatus.isPending}
                          className="w-full text-xs border border-gray-200 rounded-md px-2 py-1.5 bg-gray-50 focus:outline-none focus:ring-1 focus:ring-indigo-400 disabled:opacity-50 transition-colors"
                        >
                          {statusOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyTasksPage;

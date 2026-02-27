import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useEmployeeStatus } from '../hooks/useEmployeeStatus';

const EmployeeStatusPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const employeeId = id ?? '';

  const { data: employee, isLoading, error } = useEmployeeStatus(employeeId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-center">
          <svg className="animate-spin w-8 h-8 text-indigo-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-500 text-sm">Loading employee status...</p>
        </div>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
        Failed to load employee status
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/dashboard"
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>
      </div>

      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-xl">
              {employee.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{employee.name}</h1>
            <p className="text-gray-500">{employee.email}</p>
          </div>
        </div>

        {/* Task Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <p className="text-2xl font-bold text-gray-900">{employee.totalTasks}</p>
            <p className="text-xs font-medium text-gray-500 mt-1">Total Tasks</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-xl">
            <p className="text-2xl font-bold text-blue-600">{employee.todoTasks}</p>
            <p className="text-xs font-medium text-blue-500 mt-1">To Do</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-xl">
            <p className="text-2xl font-bold text-orange-600">{employee.inProgressTasks}</p>
            <p className="text-xs font-medium text-orange-500 mt-1">In Progress</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-xl">
            <p className="text-2xl font-bold text-green-600">{employee.doneTasks}</p>
            <p className="text-xs font-medium text-green-500 mt-1">Done</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Projects */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Assigned Projects</h2>
          {employee.projects.length === 0 ? (
            <p className="text-gray-400 text-sm">No projects assigned</p>
          ) : (
            <div className="space-y-3">
              {employee.projects.map((project) => (
                <div
                  key={project.projectId}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">{project.projectName}</p>
                    <p className="text-xs text-gray-500 capitalize mt-0.5">{project.status}</p>
                  </div>
                  <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">
                    {project.taskCount} tasks
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Upcoming Deadlines</h2>
          {employee.upcomingDeadlines.length === 0 ? (
            <p className="text-gray-400 text-sm">No upcoming deadlines</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-gray-100">
                    <th className="pb-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">Task</th>
                    <th className="pb-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">Project</th>
                    <th className="pb-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">Due</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {employee.upcomingDeadlines.map((deadline) => {
                    const isOverdue = new Date(deadline.dueDate) < new Date();
                    return (
                      <tr key={deadline.taskId}>
                        <td className="py-3 pr-4">
                          <p className="text-sm font-medium text-gray-800 truncate max-w-[140px]">
                            {deadline.taskTitle}
                          </p>
                        </td>
                        <td className="py-3 pr-4">
                          <p className="text-xs text-gray-500 truncate max-w-[100px]">
                            {deadline.projectName}
                          </p>
                        </td>
                        <td className="py-3">
                          <span className={`text-xs font-medium ${isOverdue ? 'text-red-600' : 'text-gray-600'}`}>
                            {isOverdue ? '⚠ ' : ''}
                            {new Date(deadline.dueDate).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeStatusPage;

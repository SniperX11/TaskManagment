import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { EmployeeStatus } from '../types';

interface EmployeeStatusCardProps {
  employee: EmployeeStatus;
}

const EmployeeStatusCard: React.FC<EmployeeStatusCardProps> = ({ employee }) => {
  const navigate = useNavigate();

  const completionRate =
    employee.totalTasks > 0
      ? Math.round((employee.doneTasks / employee.totalTasks) * 100)
      : 0;

  return (
    <div
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md hover:border-indigo-300 transition-all duration-200"
      onClick={() => navigate(`/employees/${employee.employeeId}`)}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-semibold text-sm">
            {employee.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 truncate">{employee.name}</h3>
          <p className="text-xs text-gray-500 truncate">{employee.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center p-2 bg-blue-50 rounded-lg">
          <p className="text-lg font-bold text-blue-600">{employee.todoTasks}</p>
          <p className="text-xs text-blue-500 font-medium">Todo</p>
        </div>
        <div className="text-center p-2 bg-orange-50 rounded-lg">
          <p className="text-lg font-bold text-orange-600">{employee.inProgressTasks}</p>
          <p className="text-xs text-orange-500 font-medium">Active</p>
        </div>
        <div className="text-center p-2 bg-green-50 rounded-lg">
          <p className="text-lg font-bold text-green-600">{employee.doneTasks}</p>
          <p className="text-xs text-green-500 font-medium">Done</p>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Completion</span>
          <span className="font-medium">{completionRate}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {employee.projects.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500 mb-1.5">Projects:</p>
          <div className="flex flex-wrap gap-1">
            {employee.projects.slice(0, 3).map((project) => (
              <span
                key={project.projectId}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full truncate max-w-[100px]"
              >
                {project.projectName}
              </span>
            ))}
            {employee.projects.length > 3 && (
              <span className="text-xs text-gray-400">+{employee.projects.length - 3} more</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeStatusCard;
